import { EMPRESA, MAPA_LINK, MAPA_EMBED } from "../data";

export const Contato = () => (
  <section id="contato" className="alt"><div className="wrap duas">
    <div>
      <h2>Onde estamos</h2>
      <p><strong>Endereço</strong><br />{EMPRESA.endereco}</p>
      <p><strong>Horário</strong><br />{EMPRESA.horarios.map(([d, h]) => <span key={d}>{d}: {h}<br /></span>)}</p>
      <p><strong>Telefones</strong><br />{EMPRESA.telefones.map(t => <a key={t} href={"tel:" + t.replace(/\D/g, "")}>{t}<br /></a>)}</p>
      <p><strong>E-mail</strong><br /><a href={"mailto:" + EMPRESA.email}>{EMPRESA.email}</a></p>
      <div className="acoes">
        <a className="btn btn-azul" href={MAPA_LINK} target="_blank" rel="noopener">Abrir no Google Maps</a>
        <a className="btn btn-ig" href={EMPRESA.instagram} target="_blank" rel="noopener noreferrer">
          <img src="/img/instagram.png" alt="Instagram" className="ig-icon" />
          <span>Instagram</span>
        </a>
      </div>
    </div>
    <div style={{ borderRadius: 16, overflow: "hidden", minHeight: 380, width: "100%", alignSelf: "stretch", boxShadow: "0 6px 20px rgba(0, 0, 0, 0.25)" }}>
      <iframe
        title="Localização da EletroGás no Google Maps"
        src={MAPA_EMBED}
        width="100%"
        height="100%"
        style={{ border: 0, width: "100%", height: "100%", minHeight: 380, display: "block" }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  </div></section>
);
