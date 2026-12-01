import { useEffect, useState } from "react";
import { CATEGORIAS_CATALOGO } from "../data";
import { linkWhats, IconeZap } from "../utils.jsx";
import { configurado } from "../lib/supabase";
import { listarProdutos } from "../lib/produtos";
import { formatarPreco } from "../lib/preco";

// Vitrine pública: mostra os produtos cadastrados no painel /#/admin
export const Catalogo = () => {
  const [produtos, setProdutos] = useState([]);
  const [categoria, setCategoria] = useState("Todas");
  const [carregando, setCarregando] = useState(configurado);

  useEffect(() => {
    if (!configurado) return;
    listarProdutos().then(setProdutos).catch(() => setProdutos([])).finally(() => setCarregando(false));
  }, []);

  if (!configurado || (!carregando && produtos.length === 0)) return null; // sem produtos, a seção some

  // Só mostra os filtros de categorias que têm produtos cadastrados
  const categorias = CATEGORIAS_CATALOGO.filter((c) => produtos.some((p) => p.categoria === c));
  const visiveis = categoria === "Todas" ? produtos : produtos.filter((p) => p.categoria === categoria);
  const pedido = (p) => `Olá! Tenho interesse neste item do catálogo: ${p.nome}${p.marca ? " (" + p.marca + ")" : ""}${p.modelo ? " - modelo " + p.modelo : ""}.`;

  return (
    <section id="catalogo"><div className="wrap">
      <h2>Catálogo de produtos e peças</h2>
      <p className="sub">Toque em “Consultar” para falar com a gente sobre o item.</p>
      <div className="marcas" style={{ marginBottom: 20 }}>
        {["Todas", ...categorias].map((c) => (
          <button key={c} className={"chip" + (c === categoria ? " ativo" : "")} onClick={() => setCategoria(c)}>{c}</button>
        ))}
      </div>
      {carregando ? <p className="sub">Carregando...</p> : (
        <div className="grid">{visiveis.map((p) => (
          <div className="card prod" key={p.id}>
            {p.foto_url ? <img src={p.foto_url} alt={p.nome} loading="lazy" /> : <div className="prod-sem-foto">Foto em breve</div>}
            <div className="prod-info">
              <span className="prod-marca">{p.marca || "Diversas marcas"}</span>
              <h3>{p.nome}</h3>
              {p.modelo && <p className="sub" style={{ margin: 0 }}>Modelo {p.modelo}</p>}
              {p.descricao && <p className="prod-desc">{p.descricao}</p>}
            </div>
            <div className="prod-rodape">
              <strong className="prod-preco">{formatarPreco(p.preco) || "Sob consulta"}</strong>
              <a className="btn btn-wa" href={linkWhats(pedido(p))} target="_blank" rel="noopener"><IconeZap /> Consultar</a>
            </div>
          </div>
        ))}</div>
      )}
    </div></section>
  );
};
