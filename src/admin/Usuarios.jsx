import { useEffect, useState } from "react";
import { listarAdmins, criarAdmin, removerAdmin } from "../lib/usuarios";

// Aba "Usuários": quem pode entrar no painel.
export function Usuarios({ meuId }) {
  const [admins, setAdmins] = useState([]);
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [msg, setMsg] = useState({ tipo: "", texto: "" });
  const [enviando, setEnviando] = useState(false);

  const carregar = () => listarAdmins().then(setAdmins).catch(() => {});
  useEffect(() => { carregar(); }, []);

  const criar = async (e) => {
    e.preventDefault();
    setEnviando(true); setMsg({ tipo: "", texto: "" });
    try {
      await criarAdmin(email.trim(), senha);
      setMsg({ tipo: "ok", texto: "Administrador criado. Passe o e-mail e a senha para ele." });
      setEmail(""); setSenha(""); carregar();
    } catch (err) { setMsg({ tipo: "erro", texto: err.message }); }
    setEnviando(false);
  };

  const remover = async (a) => {
    if (!window.confirm(`Remover o acesso de ${a.email}?`)) return;
    await removerAdmin(a.user_id);
    carregar();
  };

  return (
    <>
      <h2>Usuários</h2>
      <form onSubmit={criar} className="card">
        <h3>Novo administrador</h3>
        <div className="l2">
          <label>E-mail<input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} /></label>
          <label>Senha (mínimo 8 caracteres)<input type="text" required minLength={8} value={senha} onChange={(e) => setSenha(e.target.value)} /></label>
        </div>
        {msg.texto && <p style={{ margin: 0, color: msg.tipo === "ok" ? "#2e8b3d" : "#c0392b" }}>{msg.texto}</p>}
        <div><button className="btn btn-azul" type="submit" disabled={enviando}>{enviando ? "Criando..." : "Criar administrador"}</button></div>
      </form>
      <h3 style={{ margin: "24px 0 12px" }}>Administradores com acesso</h3>
      <div style={{ display: "grid", gap: 10 }}>
        {admins.map((a) => (
          <div className="card" key={a.user_id} style={{ display: "flex", gap: 12, alignItems: "center", padding: 12 }}>
            <div style={{ flex: 1 }}><strong>{a.email}</strong>{a.user_id === meuId && <em className="sub"> (você)</em>}</div>
            {a.user_id !== meuId && <button className="btn btn-perigo" onClick={() => remover(a)}>Remover acesso</button>}
          </div>
        ))}
      </div>
    </>
  );
}
