// Operações de administradores (quem pode entrar em /#/admin).
import { supabase } from "./supabase";

// Nome da função publicada em Supabase > Edge Functions. Precisa ser IGUAL ao nome que aparece lá.
const FUNCAO_CRIAR_ADMIN = "dynamic-worker";

export async function souAdmin(userId) {
  const { data, error } = await supabase.from("administradores").select("user_id").eq("user_id", userId).maybeSingle();
  if (error) throw error;
  return Boolean(data);
}

export async function listarAdmins() {
  const { data, error } = await supabase.from("administradores").select("*").order("criado_em");
  if (error) throw error;
  return data;
}

// A criação do login precisa de uma chave secreta, por isso acontece numa função segura
// do Supabase (supabase/functions/criar-admin), nunca no navegador.
export async function criarAdmin(email, senha) {
  const { data, error } = await supabase.functions.invoke(FUNCAO_CRIAR_ADMIN, { body: { email, senha } });
  if (error) {
    let msg = "Não foi possível criar o usuário.";
    try { msg = (await error.context.json()).erro || msg; } catch {}
    throw new Error(msg);
  }
  return data;
}

// Remove o acesso ao painel (o login continua existindo, mas sem permissão).
export async function removerAdmin(userId) {
  const { error } = await supabase.from("administradores").delete().eq("user_id", userId);
  if (error) throw error;
}
