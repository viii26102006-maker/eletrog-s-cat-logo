import { FOTO_SOBRE, SOBRE } from "../data";

export const Sobre = () => (
  <section id="sobre" className="alt"><div className="wrap duas">
    <img src={FOTO_SOBRE} alt="Loja EletroGás em Paracatu" style={{borderRadius:16,maxHeight:380,width:"100%",objectFit:"cover"}} loading="lazy" />
    <div><h2>{SOBRE.titulo}</h2>{SOBRE.texto.map(t => <p className="sub" style={{ marginBottom: 14 }} key={t}>{t}</p>)}</div>
  </div></section>
);
