-- ============================================================================
-- Freya Beauty — Esquema de RBAC (Admin) y Catálogo de Productos en Supabase
-- Ejecuta este script una sola vez en el SQL Editor de tu proyecto Supabase.
-- ============================================================================

-- 1. Roles de usuario (RBAC)
do $$
begin
  if not exists (select 1 from pg_type where typname = 'app_role') then
    create type public.app_role as enum ('admin', 'customer');
  end if;
end $$;

create table if not exists public.user_roles (
  user_id uuid not null references auth.users (id) on delete cascade,
  role public.app_role not null default 'customer',
  created_at timestamptz not null default now(),
  primary key (user_id, role)
);

alter table public.user_roles enable row level security;

-- Función segura para validar si un usuario es admin sin recursión en RLS
create or replace function public.is_admin(uid uuid default auth.uid())
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.user_roles
    where user_id = uid
      and role = 'admin'
  );
$$;

drop policy if exists "Usuarios leen su propio rol" on public.user_roles;
create policy "Usuarios leen su propio rol"
  on public.user_roles
  for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Solo admins gestionan roles" on public.user_roles;
create policy "Solo admins gestionan roles"
  on public.user_roles
  for all
  to authenticated
  using (public.is_admin(auth.uid()))
  with check (public.is_admin(auth.uid()));

-- 2. Tabla de productos del catálogo
create table if not exists public.products (
  id text primary key,
  name text not null,
  category text not null,
  additional_categories text[] not null default '{}',
  line text not null default '',
  brand text,
  description text not null default '',
  gender text not null default 'mujer' check (gender in ('mujer', 'hombre', 'unisex')),
  price integer check (price is null or price > 0),
  original_price integer check (original_price is null or original_price > 0),
  availability text not null default 'disponible' check (availability in ('disponible', 'agotado', 'vuelve-pronto')),
  variants text[] not null default '{}',
  unavailable_variants text[] not null default '{}',
  variant_label text check (variant_label is null or variant_label in ('Aroma', 'Presentación', 'Tono', 'Fórmula', 'Color', 'Opción')),
  images text[] not null default '{}',
  featured boolean not null default false,
  is_new boolean not null default false,
  promo text,
  sort_order integer not null default 0,
  section_orders jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.products
  add column if not exists section_orders jsonb not null default '{}'::jsonb;

alter table public.products enable row level security;

drop policy if exists "Catálogo público visible para todos" on public.products;
create policy "Catálogo público visible para todos"
  on public.products
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Solo admins crean productos" on public.products;
create policy "Solo admins crean productos"
  on public.products
  for insert
  to authenticated
  with check (public.is_admin(auth.uid()));

drop policy if exists "Solo admins editan productos" on public.products;
create policy "Solo admins editan productos"
  on public.products
  for update
  to authenticated
  using (public.is_admin(auth.uid()))
  with check (public.is_admin(auth.uid()));

drop policy if exists "Solo admins eliminan productos" on public.products;
create policy "Solo admins eliminan productos"
  on public.products
  for delete
  to authenticated
  using (public.is_admin(auth.uid()));

-- 3. Bucket de imágenes de productos en Storage
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do update set public = true;

drop policy if exists "Imágenes de productos públicas" on storage.objects;
create policy "Imágenes de productos públicas"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'product-images');

drop policy if exists "Solo admins suben imágenes" on storage.objects;
create policy "Solo admins suben imágenes"
  on storage.objects
  for insert
  to authenticated
  with check (bucket_id = 'product-images' and public.is_admin(auth.uid()));

drop policy if exists "Solo admins actualizan imágenes" on storage.objects;
create policy "Solo admins actualizan imágenes"
  on storage.objects
  for update
  to authenticated
  using (bucket_id = 'product-images' and public.is_admin(auth.uid()));

drop policy if exists "Solo admins eliminan imágenes" on storage.objects;
create policy "Solo admins eliminan imágenes"
  on storage.objects
  for delete
  to authenticated
  using (bucket_id = 'product-images' and public.is_admin(auth.uid()));

-- ============================================================================
-- IMPORTANTE: Después de crear tu usuario en Authentication -> Users,
-- ejecuta esta línea cambiando el correo por el tuyo para darte rol admin:
--
-- insert into public.user_roles (user_id, role)
-- select id, 'admin'::public.app_role
-- from auth.users
-- where email = 'tu-correo@ejemplo.com'
-- on conflict do nothing;
-- ============================================================================
