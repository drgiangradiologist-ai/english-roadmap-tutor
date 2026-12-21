-- English Roadmap Tutor — initial schema
-- Target: PostgreSQL 15+ / Supabase. Run with `supabase db push` or psql.
--
-- Separation of concerns (mirrors the product spec):
--   Curriculum Engine  : units, lessons, vocab_items, audio_cache  (read-only for learners)
--   Assessment & SRS   : learner_profiles, user_progress, srs_cards, error_vault
--   AI Tutor telemetry : session_logs (also used for per-user rate limiting)

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------------
-- Enums
-- ---------------------------------------------------------------------------
create type cefr_stage as enum ('A1_A2', 'B1', 'B2', 'C1_C2');
create type cefr_level as enum ('A1', 'A2', 'B1', 'B2', 'C1', 'C2');
create type skill as enum ('listening', 'speaking', 'reading', 'writing');
create type lesson_kind as enum ('ipa', 'vocab', 'grammar', 'reading', 'listening', 'speaking', 'writing');
create type progress_status as enum ('available', 'in_progress', 'completed');
create type error_type as enum ('pronunciation', 'grammar', 'collocation', 'spelling');
create type error_source as enum ('tutor', 'writing', 'speaking', 'placement');
create type srs_card_type as enum ('vocab', 'error');
create type accent as enum ('BrE', 'AmE');
create type ai_call_status as enum ('ok', 'retried', 'fallback', 'error', 'rate_limited');

-- ---------------------------------------------------------------------------
-- users: public mirror of auth.users (no secrets here)
-- ---------------------------------------------------------------------------
create table public.users (
  id            uuid primary key references auth.users (id) on delete cascade,
  email         text,
  display_name  text,
  -- Explicit consent before any raw audio could ever be stored. MVP never stores audio.
  audio_consent boolean not null default false,
  created_at    timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.users (id, email, display_name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data ->> 'display_name', split_part(new.email, '@', 1)))
  on conflict (id) do nothing;
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------------------
-- Curriculum Engine
-- ---------------------------------------------------------------------------
create table public.units (
  id            text primary key,                 -- slug, e.g. 'a1-u1-introductions'
  stage         cefr_stage not null,
  order_index   int not null,
  title         text not null,
  title_vi      text not null,
  description   text not null,
  -- Skill weights for this stage, must sum to 100. e.g. {"listening":30,"speaking":25,"reading":25,"writing":20}
  skill_weights jsonb not null,
  domain        text,                             -- null = core; 'medical', 'work', 'academic' = optional track
  unique (stage, order_index)
);

create table public.lessons (
  id            text primary key,                 -- slug, e.g. 'a1-u1-l1-ship-sheep'
  unit_id       text not null references public.units (id) on delete cascade,
  order_index   int not null,
  kind          lesson_kind not null,
  title         text not null,
  objective     text not null,                    -- one measurable can-do statement
  primary_skill skill not null,
  -- Structured lesson payload; validated by src/lib/curriculum/types.ts (LessonContentSchema).
  -- { input: {text, translation_vi}, grammar_points: [...], dictation: [...],
  --   comprehension: [...], speaking_prompts: [...], writing_task: {...}, minimal_pairs: [...] }
  content       jsonb not null default '{}'::jsonb,
  est_minutes   int not null default 10,
  unique (unit_id, order_index)
);
create index lessons_unit_idx on public.lessons (unit_id, order_index);

create table public.vocab_items (
  id            uuid primary key default gen_random_uuid(),
  unit_id       text not null references public.units (id) on delete cascade,
  lesson_id     text references public.lessons (id) on delete set null,
  headword      text not null,
  pos           text not null,                    -- n, v, adj, adv, phr v, collocation, phrase
  ipa_bre       text,                             -- British; null if not yet verified
  ipa_ame       text,                             -- American; null if not yet verified
  meaning_vi    text not null,
  example_en    text not null,
  example_vi    text,
  cefr          cefr_level not null,
  domain        text,
  -- Where the transcription came from. The AI is never allowed to invent IPA:
  -- it may only quote these columns, or say the item has no verified IPA yet.
  ipa_source    text not null default 'Curated from Oxford Learner''s Dictionaries conventions; verify before release',
  unique (unit_id, headword, pos)
);
create index vocab_unit_idx on public.vocab_items (unit_id);
create index vocab_lesson_idx on public.vocab_items (lesson_id);

-- TTS cache keyed by sha256(text | voice | speed). Audio bytes live in Storage bucket 'tts'.
create table public.audio_cache (
  hash          text primary key,
  text          text not null,
  voice         text not null,
  speed         numeric(3, 2) not null,
  storage_path  text not null,
  mime_type     text not null default 'audio/mpeg',
  byte_size     int,
  provider      text not null,
  created_at    timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Assessment & SRS Engine (all rows owned by a user)
-- ---------------------------------------------------------------------------
create table public.learner_profiles (
  user_id                uuid primary key references public.users (id) on delete cascade,
  goal                   text not null default 'general',   -- general | work | academic | travel | exam
  daily_minutes          int not null default 20 check (daily_minutes between 5 and 180),
  accent                 accent not null default 'AmE',
  domains                text[] not null default '{}',     -- optional tracks enabled, e.g. {medical}
  stage                  cefr_stage,                       -- locked starting stage after placement
  level                  cefr_level,                       -- finer estimate
  current_unit_id        text references public.units (id),
  placement_result       jsonb,                            -- per-section scores, for transparency
  placement_completed_at timestamptz,
  -- 0..100 per skill, recomputed from user_progress after each lesson
  skill_mastery          jsonb not null default '{"listening":0,"speaking":0,"reading":0,"writing":0}'::jsonb,
  created_at             timestamptz not null default now(),
  updated_at             timestamptz not null default now()
);

create table public.user_progress (
  user_id       uuid not null references public.users (id) on delete cascade,
  lesson_id     text not null references public.lessons (id) on delete cascade,
  status        progress_status not null default 'in_progress',
  score         numeric(4, 3) check (score between 0 and 1),
  -- {"listening":0.8,"writing":0.6,...} — only skills practised in this lesson
  skill_scores  jsonb not null default '{}'::jsonb,
  attempts      int not null default 0,
  started_at    timestamptz not null default now(),
  completed_at  timestamptz,
  primary key (user_id, lesson_id)
);

create table public.error_vault (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null references public.users (id) on delete cascade,
  error_type    error_type not null,
  original      text not null,
  correction    text not null,
  explanation   text not null,
  rule          text,
  source        error_source not null,
  lesson_id     text references public.lessons (id) on delete set null,
  -- normalised "type|original|correction" so repeated mistakes increment instead of duplicating
  fingerprint   text not null,
  occurrences   int not null default 1,
  first_seen_at timestamptz not null default now(),
  last_seen_at  timestamptz not null default now(),
  resolved      boolean not null default false,
  unique (user_id, fingerprint)
);
create index error_vault_user_type_idx on public.error_vault (user_id, error_type, resolved);
create index error_vault_recurring_idx on public.error_vault (user_id, occurrences desc);

create table public.srs_cards (
  id               uuid primary key default gen_random_uuid(),
  user_id          uuid not null references public.users (id) on delete cascade,
  card_type        srs_card_type not null,
  vocab_item_id    uuid references public.vocab_items (id) on delete cascade,
  error_id         uuid references public.error_vault (id) on delete cascade,
  front            text not null,
  back             text not null,
  -- SM-2 state
  ease_factor      numeric(4, 2) not null default 2.50,
  interval_days    int not null default 0,
  repetitions      int not null default 0,
  lapses           int not null default 0,
  due_at           timestamptz not null default now(),
  last_reviewed_at timestamptz,
  created_at       timestamptz not null default now(),
  check ((card_type = 'vocab' and vocab_item_id is not null) or (card_type = 'error' and error_id is not null))
);
-- Plain unique constraints (NULLs are distinct), so PostgREST upserts can target them.
alter table public.srs_cards add constraint srs_vocab_unique unique (user_id, vocab_item_id);
alter table public.srs_cards add constraint srs_error_unique unique (user_id, error_id);
create index srs_due_idx on public.srs_cards (user_id, due_at);

-- ---------------------------------------------------------------------------
-- AI telemetry (no prompts or raw audio stored — only a short summary + usage)
-- ---------------------------------------------------------------------------
create table public.session_logs (
  id            bigint generated always as identity primary key,
  user_id       uuid not null references public.users (id) on delete cascade,
  lesson_id     text references public.lessons (id) on delete set null,
  feature       text not null,             -- tutor | writing | pronunciation | placement | tts
  model         text,
  status        ai_call_status not null,
  input_tokens  int,
  output_tokens int,
  latency_ms    int,
  summary       text,                      -- <= 280 chars, for the learner's own history
  created_at    timestamptz not null default now()
);
create index session_logs_rate_idx on public.session_logs (user_id, created_at desc);

-- ---------------------------------------------------------------------------
-- updated_at helper
-- ---------------------------------------------------------------------------
create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;
create trigger learner_profiles_touch before update on public.learner_profiles
  for each row execute function public.touch_updated_at();

-- ---------------------------------------------------------------------------
-- Error Vault upsert: increments occurrences atomically and returns the row id.
-- Runs with the caller's rights, so RLS still applies.
-- ---------------------------------------------------------------------------
create or replace function public.record_error(
  p_error_type error_type,
  p_original text,
  p_correction text,
  p_explanation text,
  p_rule text,
  p_source error_source,
  p_lesson_id text
) returns uuid
language plpgsql
security invoker
set search_path = public
as $$
declare
  v_id uuid;
  v_fp text := p_error_type::text || '|' || lower(trim(p_original)) || '|' || lower(trim(p_correction));
begin
  insert into public.error_vault (user_id, error_type, original, correction, explanation, rule, source, lesson_id, fingerprint)
  values (auth.uid(), p_error_type, trim(p_original), trim(p_correction), p_explanation, p_rule, p_source, p_lesson_id, v_fp)
  on conflict (user_id, fingerprint) do update
    set occurrences  = public.error_vault.occurrences + 1,
        last_seen_at = now(),
        resolved     = false,
        explanation  = excluded.explanation
  returning id into v_id;
  return v_id;
end;
$$;

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------
alter table public.users            enable row level security;
alter table public.learner_profiles enable row level security;
alter table public.units            enable row level security;
alter table public.lessons          enable row level security;
alter table public.vocab_items      enable row level security;
alter table public.user_progress    enable row level security;
alter table public.srs_cards        enable row level security;
alter table public.error_vault      enable row level security;
alter table public.session_logs     enable row level security;
alter table public.audio_cache      enable row level security;

-- Curriculum: readable by any signed-in learner; writable only by service role (no policy = denied).
create policy "curriculum read" on public.units       for select to authenticated using (true);
create policy "curriculum read" on public.lessons     for select to authenticated using (true);
create policy "curriculum read" on public.vocab_items for select to authenticated using (true);
create policy "audio cache read" on public.audio_cache for select to authenticated using (true);

-- Own row only
create policy "own user row" on public.users
  for select to authenticated using (id = auth.uid());
create policy "own user row update" on public.users
  for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

create policy "own profile" on public.learner_profiles
  for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "own progress" on public.user_progress
  for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "own cards" on public.srs_cards
  for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "own errors" on public.error_vault
  for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
-- Logs: learners may read and append their own; never update/delete (audit trail).
create policy "own logs read" on public.session_logs
  for select to authenticated using (user_id = auth.uid());
create policy "own logs insert" on public.session_logs
  for insert to authenticated with check (user_id = auth.uid());

-- ---------------------------------------------------------------------------
-- Storage bucket for TTS audio (private; served through signed URLs)
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('tts', 'tts', false)
on conflict (id) do nothing;

create policy "tts read for learners" on storage.objects
  for select to authenticated using (bucket_id = 'tts');
