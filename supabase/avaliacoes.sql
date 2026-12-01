-- Cria a tabela das avaliações. Rode DEPOIS do migracao-usuarios.sql (precisa da função eh_admin).
-- Supabase: SQL Editor > New query > Run.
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
create policy "publico_le_avaliacoes" on public.avaliacoes for select using (ativo = true);
drop policy if exists "admin_avaliacoes" on public.avaliacoes;
create policy "admin_avaliacoes" on public.avaliacoes for all to authenticated using (public.eh_admin()) with check (public.eh_admin());
