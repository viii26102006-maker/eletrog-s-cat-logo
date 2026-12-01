import { useState } from "react";
import { MARCAS_INFO } from "../data";

// Mostra a logomarca oficial (public/img/marcas/<arquivo>). Se o arquivo não existir, mostra o nome na cor da marca.
export const LogoMarca = ({ nome }) => {
  const info = MARCAS_INFO[nome] || {};
  const [semArquivo, setSemArquivo] = useState(!info.arquivo);
  return (
    <div className="logo-marca" title={nome}>
      {semArquivo
        ? <span style={{ color: info.cor || "#1b2a38" }}>{nome}</span>
        : <img src={"/img/marcas/" + info.arquivo} alt={nome} loading="lazy" onError={() => setSemArquivo(true)} />}
    </div>
  );
};
