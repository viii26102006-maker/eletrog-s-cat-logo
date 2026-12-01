-- INSTALAÇÃO NOVA. Crie antes o usuário em Authentication > Users e troque SEU-EMAIL@AQUI.COM abaixo.
-- Cole tudo no Supabase: menu "SQL Editor" > "New query" > Run.

create table public.produtos (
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

-- Visitantes só enxergam produtos marcados como disponíveis
create policy "publico_le_ativos" on public.produtos for select using (ativo = true);
-- Lista de administradores (quem pode entrar em /#/admin)
create table public.administradores (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  criado_em timestamptz not null default now()
);
alter table public.administradores enable row level security;
create function public.eh_admin() returns boolean
language sql security definer set search_path = public stable as
$$ select exists (select 1 from public.administradores where user_id = auth.uid()) $$;
-- >>> TROQUE O E-MAIL ABAIXO <<<
insert into public.administradores (user_id, email) select id, email from auth.users where email = 'SEU-EMAIL@AQUI.COM';
create policy "admin_ve_admins" on public.administradores for select to authenticated using (public.eh_admin());
create policy "admin_remove_admins" on public.administradores for delete to authenticated using (public.eh_admin());

-- Só administradores alteram produtos
create policy "admin_tudo" on public.produtos for all to authenticated using (public.eh_admin()) with check (public.eh_admin());

-- Pasta pública de fotos
insert into storage.buckets (id, name, public) values ('produtos', 'produtos', true) on conflict do nothing;
create policy "fotos_publicas" on storage.objects for select using (bucket_id = 'produtos');
create policy "admin_envia_fotos" on storage.objects for insert to authenticated with check (bucket_id = 'produtos' and public.eh_admin());
create policy "admin_apaga_fotos" on storage.objects for delete to authenticated using (bucket_id = 'produtos' and public.eh_admin());

-- Avaliações do Google mostradas no carrossel do site
create table public.avaliacoes (
  id uuid primary key default gen_random_uuid(),
  nome text not null,
  nota int not null check (nota between 1 and 5),
  texto text not null,
  ativo boolean not null default true,
  criado_em timestamptz not null default now()
);
alter table public.avaliacoes enable row level security;
create policy "publico_le_avaliacoes" on public.avaliacoes for select using (ativo = true);
create policy "admin_avaliacoes" on public.avaliacoes for all to authenticated using (public.eh_admin()) with check (public.eh_admin());
