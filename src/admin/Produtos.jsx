import { useState } from "react";
import { CATEGORIAS_CATALOGO } from "../data";
import { FormProduto } from "./FormProduto";
import { ListaProdutos } from "./ListaProdutos";

// Aba "Produtos": ver, buscar, cadastrar, editar e excluir.
// editando: null = mostra a lista | "novo" = formulário vazio | objeto = editando aquele produto
export function Produtos({ produtos, editando, setEditando, recarregar }) {
  const [busca, setBusca] = useState("");
  const [categoria, setCategoria] = useState("Todas");

  if (editando) {
    return <FormProduto key={editando.id || "novo"} inicial={editando === "novo" ? null : editando}
      onSalvo={() => { setEditando(null); recarregar(); }} onCancelar={() => setEditando(null)} />;
  }

  const filtrados = produtos.filter((p) =>
    (categoria === "Todas" || p.categoria === categoria) &&
    (p.nome + " " + (p.marca || "") + " " + (p.modelo || "")).toLowerCase().includes(busca.toLowerCase()));

  return (
    <>
      <div className="bar" style={{ height: "auto", marginBottom: 14 }}>
        <h2 style={{ margin: 0 }}>Produtos ({filtrados.length})</h2>
        <button className="btn btn-azul" onClick={() => setEditando("novo")}>Novo produto</button>
      </div>
      <div className="l2" style={{ marginBottom: 14 }}>
        <input placeholder="Buscar por nome, marca ou modelo" value={busca} onChange={(e) => setBusca(e.target.value)} />
        <select value={categoria} onChange={(e) => setCategoria(e.target.value)}>
          {["Todas", ...CATEGORIAS_CATALOGO].map((c) => <option key={c}>{c}</option>)}</select>
      </div>
      <ListaProdutos produtos={filtrados} onEditar={setEditando} onMudou={recarregar} />
    </>
  );
}
