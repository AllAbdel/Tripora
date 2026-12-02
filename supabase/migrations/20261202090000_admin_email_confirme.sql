-- ============================================================================
-- L'administration se reconnaît à une adresse confirmée, pas à un jeton.
--
-- `is_app_admin()` comparait la liste des administrateurs à l'e-mail porté
-- par le jeton de session (`auth.jwt() ->> 'email'`). Ce n'est sûr que tant
-- que chaque façon d'obtenir un jeton vérifie l'adresse — ce qui est vrai
-- aujourd'hui (Google, lien magique, changement d'adresse confirmé), mais
-- tient à des réglages d'authentification qui vivent hors du dépôt. Qu'on
-- active un jour l'inscription par mot de passe sans confirmation, et
-- s'inscrire avec l'adresse de l'administrateur suffirait à en prendre les
-- droits : publier des applications, suspendre des comptes.
--
-- On lit donc l'adresse du compte lui-même, et seulement si elle a été
-- confirmée. Le jeton ne sert plus qu'à dire qui appelle (`auth.uid()`).
-- ============================================================================

create or replace function public.is_app_admin()
returns boolean language sql security definer stable set search_path = public as $$
  select exists (
    select 1
      from public.app_admins a
      join auth.users u on lower(u.email) = lower(a.email)
     where u.id = auth.uid()
       and u.email_confirmed_at is not null
  );
$$;

-- `create or replace` garde les droits ; on les repose quand même, pour que
-- la fonction se lise sans remonter l'historique.
revoke all on function public.is_app_admin() from public, anon;
grant execute on function public.is_app_admin() to authenticated;
