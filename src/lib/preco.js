// Formata preços em reais. Aceita "2000", "1.500", "1500,5", "R$ 120" ou texto livre.
// Texto que não é número (ex.: "A partir de 90") é mantido como foi digitado.
export function formatarPreco(valor) {
  const texto = String(valor ?? "").trim();
  if (!texto) return "";
  const limpo = texto.replace(/^R\$\s*/i, "").replace(/\s/g, "");
  if (!/^\d[\d.,]*$/.test(limpo)) return texto;

  let numero;
  if (limpo.includes(",")) numero = parseFloat(limpo.replace(/\./g, "").replace(",", "."));
  else if (/^\d{1,3}(\.\d{3})+$/.test(limpo)) numero = parseFloat(limpo.replace(/\./g, ""));
  else numero = parseFloat(limpo);
  if (Number.isNaN(numero)) return texto;

  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(numero);
}
