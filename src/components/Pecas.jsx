import { PECAS, FOTOS } from "../data";
import { linkWhats, IconeZap } from "../utils.jsx";

export const Pecas = () => (
  <section id="pecas"><div className="wrap duas">
    <div><h2>{PECAS.titulo}</h2>
      {PECAS.texto.map(t => <p className="sub" style={{ marginBottom: 12 }} key={t}>{t}</p>)}
      <p className="sub"><strong style={{ color: "var(--texto)" }}>{PECAS.chamada}</strong> {PECAS.chamadaTexto}</p>
      <a className="btn btn-azul" href={linkWhats("Olá! Preciso de uma peça. Aparelho/marca/modelo: ")}><IconeZap /> Consultar peça no WhatsApp</a></div>
    <div className="fotos">{PECAS.fotos.map(f => <img key={f} src={FOTOS[f]} alt="Peças e produtos da loja" loading="lazy" />)}</div>
  </div></section>
);
