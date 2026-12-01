import { useEffect, useState } from "react";
import { EMPRESA } from "../data";
import { supabase, configurado } from "../lib/supabase";
import { listarProdutos } from "../lib/produtos";
import { souAdmin } from "../lib/usuarios";
import { Login } from "./Login";
import { Painel } from "./Painel";
import { Produtos } from "./Produtos";
import { Usuarios } from "./Usuarios";
// Itens do menu lateral. Para criar uma nova aba: adicione aqui e em "conteudo" mais abaixo.
const ABAS = [["painel", "Painel"], ["produtos", "Produtos"], ["usuarios", "Usuários"]];

// Painel acessado em  seusite/#/admin
export function Admin() {
  const [sessao, setSessao] = useState(undefined); // undefined = verificando
  const [permitido, setPermitido] = useState(undefined);
  const [aba, setAba] = useState("painel");
  const [produtos, setProdutos] = useState([]);
  const [editando, setEditando] = useState(null);

  useEffect(() => {
    if (!configurado) return;
    supabase.auth.getSession().then(({ data }) => setSessao(data.session));
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSessao(s));
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!sessao) { setPermitido(undefined); return; }
    souAdmin(sessao.user.id).then(setPermitido).catch(() => setPermitido(false));
  }, [sessao]);

  const carregar = () => listarProdutos({ apenasAtivos: false }).then(setProdutos).catch(() => {});
  useEffect(() => { if (permitido) carregar(); }, [permitido]);

  const sair = () => supabase.auth.signOut();

  if (!configurado) {
    return (
      <div className="wrap" style={{ padding: "40px 20px" }}>
        <div className="card" style={{ maxWidth: 520, margin: "40px auto" }}>
          <h2>Painel do Administrador</h2>
          <p className="sub" style={{ margin: "8px 0 16px" }}>O catálogo com Supabase ainda não foi configurado.</p>
          <div style={{ background: "var(--fundo)", padding: "16px", borderRadius: "10px", marginBottom: "20px" }}>
            <strong style={{ display: "block", marginBottom: "8px" }}>Como ativar o acesso e o catálogo:</strong>
            <ol style={{ margin: 0, paddingLeft: 20, color: "var(--suave)", fontSize: "0.95rem", lineHeight: 1.6 }}>
              <li>Crie uma conta gratuita em <strong>supabase.com</strong> e um novo projeto.</li>
              <li>No menu <strong>SQL Editor</strong>, execute o script que está em <code>supabase/setup.sql</code>.</li>
              <li>No menu <strong>Authentication &gt; Users</strong>, crie o e-mail e a senha do administrador.</li>
              <li>Copie a URL e a Anon Key para o arquivo <code>.env</code> na raiz do projeto.</li>
            </ol>
          </div>
          <a className="btn btn-azul" href="#topo">Voltar ao site</a>
        </div>
      </div>
    );
  }

  if (sessao === undefined) {
    return (
      <div className="wrap" style={{ padding: "60px 20px", textAlign: "center" }}>
        <p className="sub">Verificando sessão...</p>
      </div>
    );
  }
  if (!sessao) return <div className="wrap"><Login /></div>;
  if (permitido === undefined) return null;
  if (!permitido) return (
    <div className="wrap"><div className="card" style={{ margin: "60px auto", maxWidth: 480 }}>
      <h3>Sem permissão</h3>
      <p>Este e-mail não está na lista de administradores. Peça a um administrador para liberar o acesso.</p>
      <button className="btn btn-azul" onClick={sair}>Sair</button>
    </div></div>
  );

  const irPara = (id) => { setAba(id); setEditando(null); };
  const conteudo = {
    painel: <Painel produtos={produtos} onNovo={() => { setAba("produtos"); setEditando("novo"); }} />,
    produtos: <Produtos produtos={produtos} editando={editando} setEditando={setEditando} recarregar={carregar} />,
    usuarios: <Usuarios meuId={sessao.user.id} />,
  };

  return (
    <div className="adm">
      <nav className="adm-menu">
        <img src={EMPRESA.logo} alt="EletroGás" />
        {ABAS.map(([id, nome]) => <button key={id} className={aba === id ? "ativo" : ""} onClick={() => irPara(id)}>{nome}</button>)}
        <a href="#topo">Ver o site</a>
        <button onClick={sair}>Sair</button>
      </nav>
      <main className="adm-main">{conteudo[aba]}</main>
    </div>
  );
}
