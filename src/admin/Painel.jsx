// Aba "Painel": resumo do catálogo.
export function Painel({ produtos, onNovo }) {
  const ativos = produtos.filter((p) => p.ativo).length;
  const categorias = new Set(produtos.map((p) => p.categoria)).size;
  const cartoes = [["Produtos cadastrados", produtos.length], ["Disponíveis no site", ativos], ["Ocultos", produtos.length - ativos], ["Categorias em uso", categorias]];
  return (
    <>
      <h2>Painel</h2>
      <div className="stats">{cartoes.map(([t, n]) => <div className="card stat" key={t}><span className="sub" style={{ margin: 0 }}>{t}</span><strong>{n}</strong></div>)}</div>
      <p><button className="btn btn-azul" onClick={onNovo}>Novo produto</button></p>
    </>
  );
}
