-- Grammar module: per-topic progress. Lesson content lives in src/content/grammar (typed, versioned with
-- the code), so topic_id is a plain text key checked by the API, not a foreign key.
create table if not exists public.grammar_progress (
  user_id     uuid not null references public.users (id) on delete cascade,
  topic_id    text not null check (topic_id ~ '^g-[a-z0-9-]+$'),
  status      text not null default 'new' check (status in ('new', 'reviewing', 'mastered')),
  best_score  double precision check (best_score between 0 and 1),
  last_score  double precision check (last_score between 0 and 1),
  attempts    int not null default 0 check (attempts >= 0),
  updated_at  timestamptz not null default now(),
  primary key (user_id, topic_id)
);
alter table public.grammar_progress enable row level security;
create policy "own grammar progress" on public.grammar_progress
  for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

-- Quick-check mistakes are filed in the error vault with their own source.
alter type error_source add value if not exists 'grammar';
