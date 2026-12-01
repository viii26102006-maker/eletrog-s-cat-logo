// Todas as operações com produtos ficam aqui (listar, salvar, excluir, enviar foto).
import { supabase } from "./supabase";

const TABELA = "produtos";
const BUCKET = "produtos"; // pasta de fotos no Supabase Storage

export async function listarProdutos({ apenasAtivos = true } = {}) {
  let consulta = supabase.from(TABELA).select("*").order("criado_em", { ascending: false });
  if (apenasAtivos) consulta = consulta.eq("ativo", true);
  const { data, error } = await consulta;
  if (error) throw error;
  return data;
}

export async function salvarProduto(produto) {
  const { id, ...campos } = produto;
  const { error } = id
    ? await supabase.from(TABELA).update(campos).eq("id", id)
    : await supabase.from(TABELA).insert(campos);
  if (error) throw error;
}

export async function excluirProduto(id) {
  const { error } = await supabase.from(TABELA).delete().eq("id", id);
  if (error) throw error;
}

// Reduz a foto (celular gera arquivos enormes) para no máximo 900px e envia.
export async function enviarFoto(arquivo) {
  const imagem = await createImageBitmap(arquivo);
  const escala = Math.min(1, 900 / Math.max(imagem.width, imagem.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(imagem.width * escala);
  canvas.height = Math.round(imagem.height * escala);
  canvas.getContext("2d").drawImage(imagem, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise((ok) => canvas.toBlob(ok, "image/jpeg", 0.8));

  const caminho = `${crypto.randomUUID()}.jpg`;
  const { error } = await supabase.storage.from(BUCKET).upload(caminho, blob, { contentType: "image/jpeg" });
  if (error) throw error;
  return supabase.storage.from(BUCKET).getPublicUrl(caminho).data.publicUrl;
}
