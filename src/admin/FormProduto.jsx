import { useState } from "react";
import { CATEGORIAS_CATALOGO, MARCAS } from "../data";
import { salvarProduto, enviarFoto } from "../lib/produtos";
import { formatarPreco } from "../lib/preco";

const VAZIO = { nome: "", categoria: CATEGORIAS_CATALOGO[0], marca: "", modelo: "", descricao: "", preco: "", foto_url: "", ativo: true };

// Serve para cadastrar (inicial vazio) e para editar (inicial = produto existente)
export function FormProduto({ inicial, onSalvo, onCancelar }) {
  const [p, setP] = useState(inicial || VAZIO);
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState("");
  const campo = (c) => (e) => setP({ ...p, [c]: e.target.value });

  const escolherFoto = async (e) => {
    const arquivo = e.target.files[0];
    if (!arquivo) return;
    setEnviando(true); setErro("");
    try { setP({ ...p, foto_url: await enviarFoto(arquivo) }); }
    catch { setErro("Não foi possível enviar a foto. Tente outra imagem."); }
    setEnviando(false);
  };

  const salvar = async (e) => {
    e.preventDefault();
    setEnviando(true); setErro("");
    try { await salvarProduto({ ...p, preco: formatarPreco(p.preco) }); onSalvo(); }
    catch { setErro("Não foi possível salvar. Verifique sua conexão e o login."); }
    setEnviando(false);
  };

  return (
    <form onSubmit={salvar} className="card">
      <h3>{p.id ? "Editar produto" : "Novo produto"}</h3>
      <label>Nome do produto<input required value={p.nome} onChange={campo("nome")} /></label>
      <div className="l2">
        <label>Categoria<select value={p.categoria} onChange={campo("categoria")}>
          {CATEGORIAS_CATALOGO.map((c) => <option key={c}>{c}</option>)}</select></label>
        <label>Marca<input list="marcas-lista" value={p.marca} onChange={campo("marca")} />
          <datalist id="marcas-lista">{MARCAS.map((m) => <option key={m} value={m} />)}</datalist></label>
      </div>
      <div className="l2">
        <label>Modelo / compatibilidade<input value={p.modelo} onChange={campo("modelo")} /></label>
        <label>Preço em reais (ex.: 120 ou 1500,50)<input inputMode="decimal" placeholder="R$ 0,00" value={p.preco} onChange={campo("preco")} onBlur={() => setP({ ...p, preco: formatarPreco(p.preco) })} /></label>
      </div>
      <label>Descrição curta<textarea rows="2" value={p.descricao} onChange={campo("descricao")} /></label>
      <label>Foto<input type="file" accept="image/*" onChange={escolherFoto} /></label>
      {p.foto_url && <img src={p.foto_url} alt="Prévia" style={{ maxHeight: 140, borderRadius: 10 }} />}
      <label style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <input type="checkbox" style={{ width: "auto" }} checked={p.ativo} onChange={(e) => setP({ ...p, ativo: e.target.checked })} />
        Disponível no site
      </label>
      {erro && <p style={{ color: "#c0392b", margin: 0 }}>{erro}</p>}
      <div className="acoes">
        <button className="btn btn-azul" type="submit" disabled={enviando}>{enviando ? "Aguarde..." : "Salvar"}</button>
        {(p.id || onCancelar) && <button className="btn btn-neutro" type="button" onClick={onCancelar}>Cancelar</button>}
      </div>
    </form>
  );
}
