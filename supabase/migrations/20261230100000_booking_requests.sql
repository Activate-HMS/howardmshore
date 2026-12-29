-- Requests sent through the Book Howard form, listed in the admin area.
-- Locked down like the other tables: only the website's server (service_role) has access.
create table public.booking_requests (
  id uuid primary key default gen_random_uuid(),
  first_name text not null check (char_length(first_name) between 1 and 100),
  last_name text not null check (char_length(last_name) between 1 and 100),
  email text not null check (char_length(email) between 3 and 200),
  phone text not null default '' check (char_length(phone) <= 50),
  organization text not null default '' check (char_length(organization) <= 200),
  inquiry_type text not null check (char_length(inquiry_type) between 1 and 100),
  timeframe text not null default '' check (char_length(timeframe) <= 200),
  message text not null check (char_length(message) between 1 and 5000),
  created_at timestamptz not null default now(),
  handled_at timestamptz
);
create index booking_requests_created_at_idx on public.booking_requests (created_at desc);

alter table public.booking_requests enable row level security;
revoke all on public.booking_requests from public, anon, authenticated;
grant select, insert, update, delete on public.booking_requests to service_role;
