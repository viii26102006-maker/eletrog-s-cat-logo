import { useState } from "react";
import { SERVICOS } from "../data";
import { linkWhats, IconeZap } from "../utils.jsx";

const TIPOS_ATENDIMENTO = ["Garantia de fábrica", "Orçamento particular"];

export const Formulario = () => {
  const [d, setD] = useState({ nome: "", fone: "", cidade: "", bairro: "", rua: "", numero: "", tipo: "", produto: "", marca: "", modelo: "", defeito: "" });
  const mudar = c => e => setD({ ...d, [c]: e.target.value });
  const enviar = e => {
    e.preventDefault();
    const msg = `Olá! Quero solicitar atendimento.\nNome: ${d.nome}\nTelefone: ${d.fone}\nEndereço: ${d.rua}, ${d.numero} — ${d.bairro}, ${d.cidade}\nTipo de atendimento: ${d.tipo}\nProduto: ${d.produto}\nMarca: ${d.marca}\nModelo: ${d.modelo}\nDefeito: ${d.defeito}`;
    window.open(linkWhats(msg), "_blank");
  };
  return (
    <section id="atendimento" className="alt"><div className="wrap" style={{maxWidth:680}}>
      <h2>Solicitar atendimento</h2><p className="sub">Preencha e enviaremos seu pedido pelo WhatsApp.</p>
      <form onSubmit={enviar}>
        <div className="l2">
          <label>Nome<input required value={d.nome} onChange={mudar("nome")} /></label>
          <label>Telefone<input required inputMode="tel" value={d.fone} onChange={mudar("fone")} /></label>
        </div>
        <div className="l2">
          <label>Cidade<input required value={d.cidade} onChange={mudar("cidade")} /></label>
          <label>Bairro<input required value={d.bairro} onChange={mudar("bairro")} /></label>
        </div>
        <div className="l2 l2-num">
          <label>Rua<input required value={d.rua} onChange={mudar("rua")} /></label>
          <label>Número<input required value={d.numero} onChange={mudar("numero")} /></label>
        </div>
        <label>Tipo de atendimento<select required value={d.tipo} onChange={mudar("tipo")}>
          <option value="">Selecione</option>{TIPOS_ATENDIMENTO.map(t => <option key={t}>{t}</option>)}</select></label>
        <div className="l2">
          <label>Produto<select required value={d.produto} onChange={mudar("produto")}>
            <option value="">Selecione</option>{SERVICOS.map(s => <option key={s.titulo}>{s.titulo}</option>)}<option>Outro</option></select></label>
          <label>Marca<input value={d.marca} onChange={mudar("marca")} /></label>
        </div>
        <label>Modelo<input value={d.modelo} onChange={mudar("modelo")} /></label>
        <label>Defeito apresentado<textarea rows="3" required value={d.defeito} onChange={mudar("defeito")} /></label>
        <button className="btn btn-wa" type="submit"><IconeZap /> Enviar pelo WhatsApp</button>
      </form>
    </div></section>
  );
};
