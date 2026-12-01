import { MARCAS } from "../data";
import { LogoMarca } from "./LogoMarca.jsx";

export const Marcas = () => (
  <section id="marcas" className="alt centro"><div className="wrap">
    <h2>Assistência técnica autorizada</h2>
    <p className="sub">Trabalhamos como assistência autorizada destas marcas.</p>
    <div className="logos-grid logos-todas">{MARCAS.map(m => <LogoMarca key={m} nome={m} />)}</div>
  </div></section>
);
