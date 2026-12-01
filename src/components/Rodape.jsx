import { EMPRESA } from "../data";

export const Rodape = () => (
  <footer>
    <div className="wrap rodape-conteudo">
      <div className="rodape-info">
        <span>© {new Date().getFullYear()} {EMPRESA.nome} — Todos os direitos reservados.</span>
        <span className="rodape-divisao">•</span>
        <a href="#/admin" className="rodape-admin">Área Administrativa</a>
      </div>
      <div className="rodape-dev">
        <a href="https://smartsolucoesinteligentes.com.br/" target="_blank" rel="noopener noreferrer">
          Desenvolvido por <strong>Smart Soluções Inteligentes</strong>
        </a>
      </div>
    </div>
  </footer>
);
