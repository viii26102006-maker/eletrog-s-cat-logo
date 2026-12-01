import { FAQ } from "../data";

export const Perguntas = () => (
  <section id="faq"><div className="wrap" style={{maxWidth:760}}>
    <h2>Perguntas frequentes</h2>
    {FAQ.map(([p, r]) => <details key={p}><summary>{p}</summary><p>{r}</p></details>)}
  </div></section>
);
