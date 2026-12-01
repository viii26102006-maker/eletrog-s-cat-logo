import { useEffect, useState } from "react";
import { EMPRESA, AVALIACOES } from "../data";
import { configurado } from "../lib/supabase";
import { listarAvaliacoes } from "../lib/avaliacoes";

export const Avaliacoes = () => {
  const [pausado, setPausado] = useState(false);
  // Com Supabase: usa as avaliações cadastradas no painel. Sem Supabase (ou se der erro): usa AVALIACOES de data.js.
  const [lista, setLista] = useState(configurado ? null : AVALIACOES);

  useEffect(() => {
    if (!configurado) return;
    listarAvaliacoes().then(setLista).catch(() => setLista(AVALIACOES));
  }, []);

  if (!lista || lista.length === 0) return null;

  // Repete a lista até ter itens suficientes e duplica a metade para o loop infinito ficar contínuo
  const metade = Array.from({ length: Math.max(1, Math.ceil(6 / lista.length)) }, () => lista).flat();
  const itens = [...metade, ...metade];

  return (
    <section id="avaliacoes" className="secao-avaliacoes">
      <div className="wrap">
        <h2>O que dizem nossos clientes</h2>
        <p className="sub">Avaliações verificadas de quem já utilizou nossos serviços em Paracatu e região.</p>
      </div>

      <div
        className="carousel-faixa"
        onMouseEnter={() => setPausado(true)}
        onMouseLeave={() => setPausado(false)}
        onTouchStart={() => setPausado(true)}
        onTouchEnd={() => setPausado(false)}
      >
        <div
          className="carousel-trilho"
          style={{ animationPlayState: pausado ? "paused" : "running" }}
        >
          {itens.map((a, i) => (
            <div className="carousel-card" key={i}>
              <div className="carousel-cabecalho">
                <div className="estrelas">{"★".repeat(a.nota)}{"☆".repeat(5 - a.nota)}</div>
                <span className="badge-google">Google</span>
              </div>
              <p className="carousel-texto">“{a.texto}”</p>
              <div className="carousel-autor">
                <span className="autor-avatar">{a.nome.charAt(0)}</span>
                <div>
                  <strong>{a.nome}</strong>
                  <span className="autor-sub">Cliente Google</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="wrap" style={{ marginTop: 28, textAlign: "center" }}>
        <a className="btn btn-azul" href={EMPRESA.googleNegocio} target="_blank" rel="noopener">
          Ver todas as avaliações no Google
        </a>
      </div>
    </section>
  );
};
