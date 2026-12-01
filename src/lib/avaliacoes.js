// Operações com as avaliações do Google cadastradas no painel.
import { supabase } from "./supabase";

const TABELA = "avaliacoes";

export async function listarAvaliacoes({ apenasAtivas = true } = {}) {
  let consulta = supabase.from(TABELA).select("*").order("criado_em", { ascending: false });
  if (apenasAtivas) consulta = consulta.eq("ativo", true);
  const { data, error } = await consulta;
  if (error) throw error;
  return data;
}

export async function salvarAvaliacao(avaliacao) {
  const { id, ...campos } = avaliacao;
  const { error } = id
    ? await supabase.from(TABELA).update(campos).eq("id", id)
    : await supabase.from(TABELA).insert(campos);
  if (error) throw error;
}

export async function excluirAvaliacao(id) {
  const { error } = await supabase.from(TABELA).delete().eq("id", id);
  if (error) throw error;
}
