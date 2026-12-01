import { useState } from "react";
import { supabase } from "../lib/supabase";

export function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  const entrar = async (e) => {
    e.preventDefault();
    setCarregando(true);
    setErro("");
    const { error } = await supabase.auth.signInWithPassword({ email, password: senha });
    if (error) setErro("E-mail ou senha incorretos.");
    setCarregando(false);
  };

  return (
    <form onSubmit={entrar} className="card" style={{ maxWidth: 380, margin: "60px auto" }}>
      <h2>Área do administrador</h2>
      <label>E-mail<input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} /></label>
      <label>Senha<input type="password" required value={senha} onChange={(e) => setSenha(e.target.value)} /></label>
      {erro && <p style={{ color: "#c0392b", margin: 0 }}>{erro}</p>}
      <div className="acoes" style={{ marginTop: 8 }}>
        <button className="btn btn-azul" type="submit" disabled={carregando}>
          {carregando ? "Entrando..." : "Entrar"}
        </button>
        <a className="btn btn-neutro" href="#topo">Voltar ao site</a>
      </div>
    </form>
  );
}
