-- ============================================================================
-- Doublure locale de la plateforme Supabase.
--
-- Ce fichier n'est JAMAIS déployé : il recrée, sur un Postgres nu, le strict
-- minimum fourni par Supabase (schéma auth, auth.uid(), rôles) afin de pouvoir
-- rejouer les migrations et tester les politiques RLS hors ligne, sans compte
-- et sans quota consommé.
-- ============================================================================

do $$ begin
  if not exists (select 1 from pg_roles where rolname = 'anon') then
    create role anon nologin noinherit;
  end if;
  if not exists (select 1 from pg_roles where rolname = 'authenticated') then
    create role authenticated nologin noinherit;
  end if;
  if not exists (select 1 from pg_roles where rolname = 'service_role') then
    create role service_role nologin noinherit bypassrls;
  end if;
end $$;

create schema if not exists auth;

create table if not exists auth.users (
  id                 uuid primary key default gen_random_uuid(),
  email              text,
  email_confirmed_at timestamptz,
  is_anonymous       boolean not null default false,
  raw_user_meta_data jsonb not null default '{}'::jsonb,
  created_at         timestamptz not null default now()
);

-- Même implémentation que Supabase : l'identité vient de la revendication JWT.
create or replace function auth.jwt()
returns jsonb language sql stable as $$
  select coalesce(nullif(current_setting('request.jwt.claims', true), '')::jsonb, '{}'::jsonb);
$$;

create or replace function auth.uid()
returns uuid language sql stable as $$
  select nullif(auth.jwt()->>'sub', '')::uuid;
$$;

create or replace function auth.role()
returns text language sql stable as $$
  select coalesce(auth.jwt()->>'role', 'anon');
$$;

-- Supabase donne aux rôles clients l'accès en exécution aux fonctions auth.*
grant usage on schema auth to anon, authenticated, service_role;
grant execute on function auth.uid() to anon, authenticated, service_role;
grant execute on function auth.jwt() to anon, authenticated, service_role;
grant execute on function auth.role() to anon, authenticated, service_role;
grant select on auth.users to service_role;

-- Supabase crée cette publication à l'initialisation du projet ; les migrations
-- ne font qu'y ajouter des tables.
do $$ begin
  if not exists (select 1 from pg_publication where pubname = 'supabase_realtime') then
    create publication supabase_realtime;
  end if;
end $$;

-- Les droits par défaut reproduisent ceux d'un projet Supabase : tout objet créé
-- ensuite par les migrations est automatiquement ouvert aux rôles clients, et
-- c'est bien la RLS — puis nos REVOKE explicites — qui referment.
grant usage on schema public to anon, authenticated, service_role;
alter default privileges in schema public
  grant all on tables to anon, authenticated, service_role;
alter default privileges in schema public
  grant all on functions to anon, authenticated, service_role;
alter default privileges in schema public
  grant all on sequences to anon, authenticated, service_role;
