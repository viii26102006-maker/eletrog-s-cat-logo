import { excluirProduto } from "../lib/produtos";

export function ListaProdutos({ produtos, onEditar, onMudou }) {
  const excluir = async (p) => {
    if (!window.confirm(`Excluir "${p.nome}"? Essa ação não pode ser desfeita.`)) return;
    await excluirProduto(p.id);
    onMudou();
  };

  if (produtos.length === 0) return <p className="sub">Nenhum produto cadastrado ainda.</p>;
  return (
    <div style={{ display: "grid", gap: 10 }}>
      {produtos.map((p) => (
        <div className="card" key={p.id} style={{ display: "flex", gap: 12, alignItems: "center", padding: 12 }}>
          {p.foto_url && <img src={p.foto_url} alt="" style={{ width: 56, height: 56, objectFit: "cover", borderRadius: 8 }} />}
          <div style={{ flex: 1, minWidth: 0 }}>
            <strong>{p.nome}</strong>{!p.ativo && <em style={{ color: "var(--suave)" }}> (oculto)</em>}
            <div className="sub" style={{ margin: 0 }}>{p.categoria}{p.marca ? " · " + p.marca : ""}</div>
          </div>
          <button className="btn btn-azul" onClick={() => onEditar(p)}>Editar</button>
          <button className="btn btn-perigo" onClick={() => excluir(p)}>Excluir</button>
        </div>
      ))}
    </div>
  );
}
