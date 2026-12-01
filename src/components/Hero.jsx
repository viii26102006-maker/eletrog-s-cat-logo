import { HERO, FOTO_HERO, MARCAS_GARANTIA } from "../data";
import { linkWhats, IconeZap } from "../utils.jsx";
import { LogoMarca } from "./LogoMarca.jsx";

export const Hero = () => (
  <div className="hero" id="topo"><div className="wrap hero-g">
    <div>
      <h1>{HERO.titulo}</h1><p>{HERO.texto}</p>
      <div className="acoes">
        <a className="btn btn-wa" href={linkWhats()}><IconeZap /> Chamar no WhatsApp</a>
        <a className="btn btn-borda" href="#atendimento">Solicitar atendimento</a>
      </div>
      <div className="selos">{HERO.selos.map(s => <span key={s}>✓ {s}</span>)}</div>
      <div className="hero-marcas">
        <small>Garantia de fábrica e assistência autorizada:</small>
        <div className="logos-grid">{MARCAS_GARANTIA.map(m => <LogoMarca key={m} nome={m} />)}</div>
      </div>
    </div>
    <img src={FOTO_HERO} alt="Estrutura da loja EletroGás em Paracatu" />
  </div></div>
);
