-- Static card codes: each person keeps one permanent QR code instead of one that rotates.
-- The code is still a random token (never a user id), and scanning it only requests a reveal;
-- nothing is shown until both people tap Reveal. People can reset their code from Settings.

-- Old rotating codes are useless now; clear them and keep one code per person.
delete from public.card_tokens;
alter table public.card_tokens alter column expires_at drop not null;
alter table public.card_tokens alter column expires_at drop default;
create unique index card_tokens_one_per_user on public.card_tokens (user_id);

-- Housekeeping no longer touches card codes (they don't expire).
create or replace function public.expire_stale()
returns void language sql as $$
  update public.exchanges set status = 'expired'
    where status in ('pending','awaiting_assessment') and expires_at < now();
$$;
