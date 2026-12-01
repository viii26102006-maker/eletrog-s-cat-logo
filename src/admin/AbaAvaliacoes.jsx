import { useEffect, useState } from "react";
import { listarAvaliacoes, salvarAvaliacao, excluirAvaliacao } from "../lib/avaliacoes";

const VAZIA = { nome: "", nota: 5, texto: "", ativo: true };

// Aba "Avaliações": cadastrar, editar, ocultar e excluir as avaliações que aparecem no carrossel do site.
export function AbaAvaliacoes() {
  const [lista, setLista] = useState([]);
  const [form, setForm] = useState(VAZIA);
  const [erro, setErro] = useState("");
  const [salvando, setSalvando] = useState(false);

  const carregar = () => listarAvaliacoes({ apenasAtivas: false }).then(setLista).catch(() => setErro("Não foi possível carregar. A tabela de avaliações já foi criada no Supabase? (veja o README)"));
  useEffect(() => { carregar(); }, []);

  const campo = (c) => (e) => setForm({ ...form, [c]: e.target.value });

  const salvar = async (e) => {
    e.preventDefault();
    setSalvando(true); setErro("");
    try {
      await salvarAvaliacao({ ...form, nota: Number(form.nota) });
      setForm(VAZIA); carregar();
    } catch { setErro("Não foi possível salvar a avaliação."); }
    setSalvando(false);
  };

  const excluir = async (a) => {
    if (!window.confirm(`Excluir a avaliação de ${a.nome}?`)) return;
    await excluirAvaliacao(a.id);
    carregar();
  };

  return (
    <>
      <h2>Avaliações</h2>
      <form onSubmit={salvar} className="card">
        <h3>{form.id ? "Editar avaliação" : "Nova avaliação"}</h3>
        <p className="sub" style={{ margin: 0 }}>Copie do perfil da empresa no Google apenas avaliações reais, com o nome e a nota que o cliente deu.</p>
        <div className="l2">
          <label>Nome do cliente<input required value={form.nome} onChange={campo("nome")} /></label>
          <label>Nota<select value={form.nota} onChange={campo("nota")}>{[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} {n === 1 ? "estrela" : "estrelas"}</option>)}</select></label>
        </div>
        <label>Texto da avaliação<textarea required rows="3" value={form.texto} onChange={campo("texto")} /></label>
        <label style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <input type="checkbox" style={{ width: "auto" }} checked={form.ativo} onChange={(e) => setForm({ ...form, ativo: e.target.checked })} />
          Mostrar no site
        </label>
        {erro && <p style={{ color: "#c0392b", margin: 0 }}>{erro}</p>}
        <div className="acoes">
          <button className="btn btn-azul" type="submit" disabled={salvando}>{salvando ? "Salvando..." : "Salvar"}</button>
          {form.id && <button className="btn btn-neutro" type="button" onClick={() => setForm(VAZIA)}>Cancelar</button>}
        </div>
      </form>

      <h3 style={{ margin: "24px 0 12px" }}>Avaliações cadastradas ({lista.length})</h3>
      <div style={{ display: "grid", gap: 10 }}>
        {lista.length === 0 && <p className="sub">Nenhuma avaliação cadastrada ainda.</p>}
        {lista.map((a) => (
          <div className="card" key={a.id} style={{ display: "flex", gap: 12, alignItems: "center", padding: 12 }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <strong>{a.nome}</strong> <span className="estrelas">{"★".repeat(a.nota)}</span>{!a.ativo && <em className="sub"> (oculta)</em>}
              <div className="sub" style={{ margin: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{a.texto}</div>
            </div>
            <button className="btn btn-azul" onClick={() => { setForm(a); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Editar</button>
            <button className="btn btn-perigo" onClick={() => excluir(a)}>Excluir</button>
          </div>
        ))}
      </div>
    </>
  );
}
