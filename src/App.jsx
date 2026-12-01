import { Cabecalho } from "./components/Cabecalho.jsx";
import { Hero } from "./components/Hero.jsx";
import { Servicos } from "./components/Servicos.jsx";
import { Catalogo } from "./components/Catalogo.jsx";
import { Admin } from "./admin/Admin.jsx";
import { Marcas } from "./components/Marcas.jsx";
import { Pecas } from "./components/Pecas.jsx";
import { Sobre } from "./components/Sobre.jsx";
import { Formulario } from "./components/Formulario.jsx";
import { Perguntas } from "./components/Perguntas.jsx";
import { Contato } from "./components/Contato.jsx";
import { Rodape } from "./components/Rodape.jsx";
import { useEffect, useState } from "react";
import { linkWhats, IconeZap } from "./utils.jsx";

// Para mudar a ordem das seções, mude a ordem das linhas abaixo.
export default function App() {
  // O painel do administrador abre em  seusite/#/admin
  const [hash, setHash] = useState(window.location.hash);
  useEffect(() => {
    const mudou = () => setHash(window.location.hash);
    window.addEventListener("hashchange", mudou);
    return () => window.removeEventListener("hashchange", mudou);
  }, []);
  if (hash.startsWith("#/admin")) return <Admin />;

  return (
    <>
      <Cabecalho />
      <Hero />
      <Servicos />
      <Catalogo />
      <Marcas />
      <Pecas />
      <Sobre />
      <Formulario />
      <Perguntas />
      <Contato />
      <Rodape />
      <a className="btn btn-wa flutuante" href={linkWhats()}><IconeZap /> WhatsApp</a>
    </>
  );
}
