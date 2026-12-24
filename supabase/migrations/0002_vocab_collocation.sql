-- Diagnostic imaging pack: collocations per vocab item, and an explicit IPA check status.
-- ipa_source values written by the seed: 'oxford' (BrE + NAmE compared with Oxford Learner's
-- Dictionaries), 'oxford-bre' (BrE compared only), 'unverified' (not yet compared; the UI says so).
alter table public.vocab_items add column if not exists collocation text;
alter table public.vocab_items alter column ipa_source set default 'unverified';
update public.vocab_items set ipa_source = 'unverified'
  where ipa_source not in ('oxford', 'oxford-bre', 'unverified');
