-- Admin accounts, blog posts and sign-in limits for the /admin area.
-- Only the website's server (service_role) may touch these: row level security is on with no
-- policies, and the public API roles have no privileges at all.

create table public.admin_users (
  id uuid primary key default gen_random_uuid(),
  name text not null check (name <> ''),
  email text not null unique check (email = lower(email)),
  password_hash text not null,
  created_at timestamptz not null default now(),
  last_login_at timestamptz
);

-- One row. The key that signs login cookies, generated here so it never appears in the code.
create table public.admin_settings (
  id boolean primary key default true check (id),
  session_secret text not null
    default replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', '')
);
insert into public.admin_settings default values;

create table public.admin_login_attempts (
  key text primary key, -- a hash of address + email, not the values themselves
  tries integer not null,
  expires_at timestamptz not null
);

-- Posts written in the admin area, and edited versions of articles imported from WordPress
-- (those keep their originals in content/blog). `meta` is the site's BlogPostMeta.
create table public.blog_posts (
  slug text primary key check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text generated always as (meta ->> 'title') stored,
  status text generated always as (meta ->> 'status') stored check (status in ('draft', 'published')),
  meta jsonb not null,
  body text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (meta ->> 'slug' is not distinct from slug),
  check (meta ->> 'title' is not null and meta ->> 'status' is not null)
);

alter table public.admin_users enable row level security;
alter table public.admin_settings enable row level security;
alter table public.admin_login_attempts enable row level security;
alter table public.blog_posts enable row level security;

revoke all on public.admin_users, public.admin_settings, public.admin_login_attempts, public.blog_posts
  from public, anon, authenticated;
grant select, insert, update, delete
  on public.admin_users, public.admin_settings, public.admin_login_attempts, public.blog_posts
  to service_role;

-- Errors raised with the default code (P0001) are shown to the admin as written.

create function public.admin_create_user(p_name text, p_email text, p_password_hash text, p_first_only boolean)
returns setof public.admin_users
language plpgsql security invoker set search_path = ''
as $$
begin
  lock table public.admin_users in share row exclusive mode;
  if p_first_only and exists (select 1 from public.admin_users) then
    raise exception 'The first account already exists. Please sign in.';
  end if;
  if exists (select 1 from public.admin_users where email = lower(p_email)) then
    raise exception 'Someone already uses this email.';
  end if;
  return query
    insert into public.admin_users (name, email, password_hash)
    values (p_name, lower(p_email), p_password_hash)
    returning *;
end $$;

create function public.admin_delete_user(p_id uuid)
returns void
language plpgsql security invoker set search_path = ''
as $$
begin
  lock table public.admin_users in share row exclusive mode;
  if (select count(*) from public.admin_users) <= 1 then
    raise exception 'You can''t remove the last account.';
  end if;
  delete from public.admin_users where id = p_id;
end $$;

-- Counts a sign-in attempt and says whether it may go ahead (5 per 15 minutes).
create function public.admin_login_attempt(p_key text)
returns boolean
language plpgsql security invoker set search_path = ''
as $$
declare
  n integer;
begin
  delete from public.admin_login_attempts where expires_at < now();
  insert into public.admin_login_attempts as a (key, tries, expires_at)
  values (p_key, 1, now() + interval '15 minutes')
  on conflict (key) do update set
    tries = a.tries + 1,
    expires_at = case when a.tries < 5 then excluded.expires_at else a.expires_at end
  returning a.tries into n;
  return n <= 5;
end $$;

-- p_previous_slug is the post's address before this save, or null for a new post.
create function public.admin_save_post(p_meta jsonb, p_body text, p_previous_slug text)
returns void
language plpgsql security invoker set search_path = ''
as $$
declare
  v_slug text := p_meta ->> 'slug';
begin
  if v_slug is distinct from p_previous_slug then
    if exists (select 1 from public.blog_posts where slug = v_slug) then
      raise exception 'Another post already uses this web address.';
    end if;
    update public.blog_posts set slug = v_slug, meta = p_meta, body = p_body, updated_at = now()
    where slug = p_previous_slug;
    if found then return; end if;
  end if;
  insert into public.blog_posts (slug, meta, body) values (v_slug, p_meta, p_body)
  on conflict (slug) do update set meta = excluded.meta, body = excluded.body, updated_at = now();
end $$;

revoke all on function
  public.admin_create_user(text, text, text, boolean),
  public.admin_delete_user(uuid),
  public.admin_login_attempt(text),
  public.admin_save_post(jsonb, text, text)
  from public, anon, authenticated;
grant execute on function
  public.admin_create_user(text, text, text, boolean),
  public.admin_delete_user(uuid),
  public.admin_login_attempt(text),
  public.admin_save_post(jsonb, text, text)
  to service_role;
