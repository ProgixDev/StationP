-- ============================================================
-- StreetCharge — table des inscriptions (leads landing page)
-- À exécuter dans le SQL Editor du projet Supabase du client.
-- ============================================================

create table if not exists public.inscriptions (
  id               uuid primary key default gen_random_uuid(),
  created_at       timestamptz not null default now(),
  type_utilisateur text not null check (type_utilisateur in ('Conducteur', 'Propriétaire (Hôte)')),
  nom              text not null,
  email            text not null,
  telephone        text,
  code_postal      text,
  adresse          text,
  info_borne       text,
  source           text not null default 'landing'
);

-- RLS activé : aucune policy publique.
-- Seule la service_role key (utilisée côté serveur par l'API Next.js)
-- peut lire/écrire. Les visiteurs du site n'ont aucun accès direct.
alter table public.inscriptions enable row level security;

create index if not exists inscriptions_type_idx on public.inscriptions (type_utilisateur);
create index if not exists inscriptions_created_idx on public.inscriptions (created_at desc);
