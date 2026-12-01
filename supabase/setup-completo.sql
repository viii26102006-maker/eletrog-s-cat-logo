-- =====================================================
-- EletroGás: script completo (produtos, fotos, administradores, avaliações)
-- Pode ser rodado mais de uma vez sem problema.
-- =====================================================

-- 1) PRODUTOS ------------------------------------------------
create table if not exists public.produtos (
  id uuid primary key default gen_random_uuid(),
  nome text not null,
  categoria text not null,
  marca text,
  modelo text,
  descricao text,
  preco text,
  foto_url text,
  ativo boolean not null default true,
  criado_em timestamptz not null default now()
);
alter table public.produtos enable row level security;

-- 2) ADMINISTRADORES -----------------------------------------
create table if not exists public.administradores (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  criado_em timestamptz not null default now()
);
alter table public.administradores enable row level security;

create or replace function public.eh_admin() returns boolean
language sql security definer set search_path = public stable as
$$ select exists (select 1 from public.administradores where user_id = auth.uid()) $$;

-- >>> TROQUE AQUI pelo e-mail com que você faz login <<<
insert into public.administradores (user_id, email)
select id, email from auth.users
where lower(email) = lower('jackpot26102006@outlook.com')
on conflict do nothing;

drop policy if exists "admin_ve_admins" on public.administradores;
create policy "admin_ve_admins" on public.administradores
  for select to authenticated using (public.eh_admin());
drop policy if exists "admin_remove_admins" on public.administradores;
create policy "admin_remove_admins" on public.administradores
  for delete to authenticated using (public.eh_admin());

-- 3) REGRAS DE ACESSO AOS PRODUTOS ---------------------------
drop policy if exists "publico_le_ativos" on public.produtos;
create policy "publico_le_ativos" on public.produtos
  for select using (ativo = true);

drop policy if exists "admin_tudo" on public.produtos;
create policy "admin_tudo" on public.produtos
  for all to authenticated
  using (public.eh_admin()) with check (public.eh_admin());

-- 4) FOTOS (Storage) -----------------------------------------
insert into storage.buckets (id, name, public)
values ('produtos', 'produtos', true) on conflict do nothing;

drop policy if exists "fotos_publicas" on storage.objects;
create policy "fotos_publicas" on storage.objects
  for select using (bucket_id = 'produtos');

drop policy if exists "admin_envia_fotos" on storage.objects;
create policy "admin_envia_fotos" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'produtos' and public.eh_admin());

drop policy if exists "admin_apaga_fotos" on storage.objects;
create policy "admin_apaga_fotos" on storage.objects
  for delete to authenticated
  using (bucket_id = 'produtos' and public.eh_admin());

-- 5) AVALIAÇÕES ----------------------------------------------
create table if not exists public.avaliacoes (
  id uuid primary key default gen_random_uuid(),
  nome text not null,
  nota int not null check (nota between 1 and 5),
  texto text not null,
  ativo boolean not null default true,
  criado_em timestamptz not null default now()
);
alter table public.avaliacoes enable row level security;

drop policy if exists "publico_le_avaliacoes" on public.avaliacoes;
create policy "publico_le_avaliacoes" on public.avaliacoes
  for select using (ativo = true);

drop policy if exists "admin_avaliacoes" on public.avaliacoes;
create policy "admin_avaliacoes" on public.avaliacoes
  for all to authenticated
  using (public.eh_admin()) with check (public.eh_admin());

-- 6) CONFERÊNCIA: deve listar o seu e-mail ------------------
select * from public.administradores;
