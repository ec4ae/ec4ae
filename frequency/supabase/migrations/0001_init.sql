-- Frequency: initial schema.
--
-- Security model
--   * Every user (including someone who just scanned a card) has a Supabase auth user.
--     Unregistered scanners are signed in anonymously and upgrade later.
--   * Answers live in `profile_answers`, readable ONLY by their owner. The other person
--     never sees answers, only the computed result in `reveals`.
--   * All exchange state changes go through Next.js API routes using the service role,
--     so the rules (token expiry, consent, rate limits, blocks) live in one place.
--     Clients can read rows they participate in; they cannot write exchanges or reveals.

create extension if not exists pgcrypto;

-- ---------- profiles ----------
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  first_name text not null default '',
  photo_url text,
  birthdate date,
  -- Self-description and who they want to see in Romantic mode. Used only for gating.
  gender text,
  interested_in text[] not null default '{}',
  age_min int not null default 18 check (age_min >= 18),
  age_max int not null default 99 check (age_max >= age_min),
  modes text[] not null default '{friendship}'
    check (modes <@ array['romantic','friendship','professional']),
  show_exact_scores boolean not null default true,
  -- Shared only with people where BOTH tapped "Stay connected" (e.g. phone or Instagram).
  contact text,
  quick_accept_until timestamptz,
  completeness numeric not null default 0,
  answers_updated_at timestamptz,
  created_at timestamptz not null default now()
);

-- Note: there is deliberately no way for a client to read anyone else's profile.
-- The consent prompt gets the other person's first name + photo from the API,
-- only for an exchange they are part of. This prevents enumerating users.

create table public.profile_answers (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  answers jsonb not null default '{}'::jsonb,
  -- Per-section timestamp of the last full retake, for the 7-day retake limit.
  section_retaken_at jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- ---------- card tokens (rotating QR) ----------
-- A QR code holds one of these, never a user id. They expire ~45s after issue
-- (the card refreshes every 30s) so screenshots and photos stop working.
create table public.card_tokens (
  token text primary key default encode(gen_random_bytes(18), 'hex'),
  user_id uuid not null references public.profiles(id) on delete cascade,
  expires_at timestamptz not null default now() + interval '45 seconds',
  created_at timestamptz not null default now()
);
create index on public.card_tokens (user_id, expires_at);

-- ---------- exchanges ----------
-- owner = the person who showed the card; scanner = the person who scanned it.
create type public.exchange_status as enum (
  'pending',              -- scanned, waiting for both to tap Reveal
  'awaiting_assessment',  -- scanner isn't registered yet; deferred reveal (7 days)
  'revealed',
  'declined',
  'expired',
  'cancelled'
);

create table public.exchanges (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  scanner_id uuid not null references public.profiles(id) on delete cascade,
  status public.exchange_status not null default 'pending',
  owner_consent boolean,
  scanner_consent boolean,
  method text not null default 'qr' check (method in ('qr','nfc','nearby')),
  expires_at timestamptz not null default now() + interval '60 seconds',
  created_at timestamptz not null default now(),
  check (owner_id <> scanner_id)
);
create index on public.exchanges (owner_id, status, created_at desc);
create index on public.exchanges (scanner_id, status, created_at desc);

-- ---------- reveals (snapshots) ----------
create table public.reveals (
  id uuid primary key default gen_random_uuid(),
  exchange_id uuid not null unique references public.exchanges(id) on delete cascade,
  user_a uuid not null references public.profiles(id) on delete cascade,
  user_b uuid not null references public.profiles(id) on delete cascade,
  result jsonb not null,
  engine_version text not null,
  saved_a boolean not null default false,
  saved_b boolean not null default false,
  connect_a boolean not null default false,
  connect_b boolean not null default false,
  -- Set when either profile changes after the reveal ("Profiles have changed").
  stale boolean not null default false,
  created_at timestamptz not null default now()
);
create index on public.reveals (user_a, created_at desc);
create index on public.reveals (user_b, created_at desc);

-- ---------- blocks & reports ----------
create table public.blocks (
  blocker_id uuid not null references public.profiles(id) on delete cascade,
  blocked_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (blocker_id, blocked_id)
);

create table public.reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid not null references public.profiles(id) on delete cascade,
  reported_id uuid not null references public.profiles(id) on delete cascade,
  exchange_id uuid references public.exchanges(id) on delete set null,
  reason text not null,
  created_at timestamptz not null default now()
);

-- ---------- Row Level Security ----------
alter table public.profiles enable row level security;
alter table public.profile_answers enable row level security;
alter table public.card_tokens enable row level security;
alter table public.exchanges enable row level security;
alter table public.reveals enable row level security;
alter table public.blocks enable row level security;
alter table public.reports enable row level security;

create policy "own profile: read" on public.profiles for select using (auth.uid() = id);
create policy "own profile: insert" on public.profiles for insert with check (auth.uid() = id);
create policy "own profile: update" on public.profiles for update using (auth.uid() = id);

create policy "own answers: read" on public.profile_answers for select using (auth.uid() = user_id);
-- Answers are written through the API (retake limits, completeness), not directly.

create policy "participants read exchanges" on public.exchanges for select
  using (auth.uid() in (owner_id, scanner_id));

create policy "participants read reveals" on public.reveals for select
  using (auth.uid() in (user_a, user_b));

create policy "own blocks" on public.blocks for select using (auth.uid() = blocker_id);
create policy "own reports" on public.reports for select using (auth.uid() = reporter_id);
-- card_tokens: no client policies; issued and redeemed only by the API.

-- ---------- helpers ----------
-- One reveal per pair per day (prevents probing someone's answers by re-comparing).
create or replace function public.pair_revealed_today(a uuid, b uuid)
returns boolean language sql stable as $$
  select exists (
    select 1 from public.reveals
    where ((user_a = a and user_b = b) or (user_a = b and user_b = a))
      and created_at > now() - interval '1 day'
  );
$$;

create or replace function public.is_blocked(a uuid, b uuid)
returns boolean language sql stable as $$
  select exists (
    select 1 from public.blocks
    where (blocker_id = a and blocked_id = b) or (blocker_id = b and blocked_id = a)
  );
$$;

-- Mark saved results stale when someone updates their answers.
create or replace function public.mark_reveals_stale()
returns trigger language plpgsql as $$
begin
  update public.reveals set stale = true
  where (user_a = new.user_id or user_b = new.user_id) and stale = false;
  return new;
end;
$$;
create trigger answers_changed after update of answers on public.profile_answers
  for each row execute function public.mark_reveals_stale();

-- Housekeeping: expire old tokens and unanswered exchanges (run on a schedule, e.g. pg_cron every minute).
create or replace function public.expire_stale()
returns void language sql as $$
  delete from public.card_tokens where expires_at < now() - interval '5 minutes';
  update public.exchanges set status = 'expired'
    where status in ('pending','awaiting_assessment') and expires_at < now();
$$;

-- Realtime: both phones subscribe to their exchange row for the instant reveal.
alter publication supabase_realtime add table public.exchanges;
