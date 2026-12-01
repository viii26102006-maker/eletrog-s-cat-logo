-- PARA QUEM JÁ RODOU O setup.sql ANTES. Rode no Supabase: SQL Editor > New query > Run.
-- ANTES DE RODAR: troque SEU-EMAIL@AQUI.COM (linha marcada) pelo e-mail do administrador que você já criou.

create table if not exists public.administradores (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  criado_em timestamptz not null default now()
);
alter table public.administradores enable row level security;

create or replace function public.eh_admin() returns boolean
language sql security definer set search_path = public stable as
$$ select exists (select 1 from public.administradores where user_id = auth.uid()) $$;

-- >>> TROQUE O E-MAIL ABAIXO <<<
insert into public.administradores (user_id, email)
select id, email from auth.users where email = 'SEU-EMAIL@AQUI.COM' on conflict do nothing;

drop policy if exists "admin_ve_admins" on public.administradores;
create policy "admin_ve_admins" on public.administradores for select to authenticated using (public.eh_admin());
drop policy if exists "admin_remove_admins" on public.administradores;
create policy "admin_remove_admins" on public.administradores for delete to authenticated using (public.eh_admin());

-- Agora só quem está em "administradores" altera produtos e fotos (antes era qualquer usuário logado)
drop policy if exists "admin_tudo" on public.produtos;
create policy "admin_tudo" on public.produtos for all to authenticated using (public.eh_admin()) with check (public.eh_admin());
drop policy if exists "admin_envia_fotos" on storage.objects;
create policy "admin_envia_fotos" on storage.objects for insert to authenticated with check (bucket_id = 'produtos' and public.eh_admin());
drop policy if exists "admin_apaga_fotos" on storage.objects;
create policy "admin_apaga_fotos" on storage.objects for delete to authenticated using (bucket_id = 'produtos' and public.eh_admin());
