import { SERVICOS } from "../data";

export const Servicos = () => (
  <section id="servicos" className="centro"><div className="wrap">
    <h2>Nossos serviços</h2><p className="sub">Escolha a categoria do seu aparelho.</p>
    <div className="servicos-grid">{SERVICOS.map(s => (
      <div className="card" key={s.titulo}><div className="ico">{s.icone}</div><h3>{s.titulo}</h3>
        <ul>{s.itens.map(i => <li key={i}>{i}</li>)}</ul></div>
    ))}</div>
  </div></section>
);
