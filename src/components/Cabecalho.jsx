import { EMPRESA, MENU } from "../data";
import { configurado } from "../lib/supabase";
import { linkWhats, IconeZap } from "../utils.jsx";

export const Cabecalho = () => (
  <header><div className="wrap bar">
    <a href="#topo" style={{display:"flex",alignItems:"center",gap:10}}>
      <img src={EMPRESA.logo} alt="Logo EletroGás" />
      <strong>{EMPRESA.nome}</strong>
    </a>
    <nav className="nav">{MENU.filter(([t]) => t !== "Catálogo" || configurado).map(([t, h]) => <a key={h} href={h}>{t}</a>)}</nav>
    <a className="btn btn-wa" href={linkWhats()}><IconeZap /> WhatsApp</a>
  </div></header>
);
