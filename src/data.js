/* DADOS DO SITE — edite textos, links, serviços, marcas, FAQ e avaliações aqui. */
export const EMPRESA = {
  nome: "EletroGás",
  slogan: "Assistência Técnica",
  logo: "/img/logo.png",
  endereco: "R. Benedito Laboissere, 185 — Centro, Paracatu/MG",
  telefones: ["(38) 3671-2300", "(38) 3671-3913"],
  whatsappNumero: "553836712300",
  whatsappTexto: "Olá! Vim pelo site da EletroGás e gostaria de atendimento.",
  email: "atendimento@eletrogasservicos.com.br",
  instagram: "https://www.instagram.com/eletrogasrefrigeracao/",
  googleNegocio: "https://www.google.com/search?q=Eletrog%C3%A1s+Refrigera%C3%A7%C3%A3o+e+Assist%C3%AAncia+T%C3%A9cnica&hl=pt-BR",
  horarios: [["Segunda a sexta", "08h às 18h"], ["Sábado", "08h às 12h"], ["Domingo", "Fechado"]],
};
export const MAPA_LINK = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("EletroGás Refrigeração, R. Benedito Laboissere, 185, Paracatu MG");
export const MAPA_EMBED = "https://maps.google.com/maps?q=" + encodeURIComponent("EletroGás Refrigeração, R. Benedito Laboissere, 185, Paracatu MG") + "&t=&z=16&ie=UTF8&iwloc=&output=embed";

export const FOTOS = { entrada: "/img/entrada.jpg", pecas: "/img/pecas.jpg", climatizador: "/img/climatizador.jpg", balcao: "/img/balcao.jpg", conectores: "/img/conectores.jpg", ventiladores: "/img/ventiladores.jpg" };

// Qual foto aparece em cada lugar. Quando chegarem as fotos novas, coloque em public/img/ e troque o caminho aqui.
// TODO: hero -> foto organizada da estrutura da loja | sobre -> foto da fachada ou da equipe
export const FOTO_HERO = FOTOS.pecas;
export const FOTO_SOBRE = FOTOS.entrada;

export const HERO = {
  titulo: "Assistência Técnica Autorizada em Paracatu e Região",
  texto: "Especialistas em conserto e manutenção de geladeiras, máquinas de lavar, freezers, eletrodomésticos e ar-condicionado. Trabalhamos com peças originais e compatíveis, oferecendo qualidade e confiança em cada atendimento.",
  selos: ["Autorizada de várias marcas", "Atendimento residencial", "Atendimento para empresas"],
};

export const SERVICOS = [
  { icone: "❄️", titulo: "Refrigeração", itens: ["Geladeiras e refrigeradores", "Freezers", "Bebedouros", "Purificadores de água", "Cervejeiras"] },
  { icone: "🧺", titulo: "Lavanderia", itens: ["Lavadoras", "Lava e seca", "Tanquinhos", "Centrífugas"] },
  { icone: "🍽️", titulo: "Cozinha", itens: ["Fogões", "Cooktops", "Lava-louças", "Micro-ondas", "Fornos"] },
  { icone: "🌬️", titulo: "Climatização", itens: ["Instalação, manutenção e conserto de ar-condicionado"] },
  { icone: "🔌", titulo: "Eletroportáteis", itens: ["Ferro de passar", "Liquidificador e batedeira", "Secador de cabelo", "Air fryer e panela elétrica", "Lixadeira de unha"] },
];

export const MARCAS = ["Brastemp","Consul","Electrolux","LG","Philco","Britânia","Mondial","Agratto","Ventisol","Elgin","EOS","Latina"];

// Marcas em que fazemos atendimento de garantia de fábrica (aparecem no topo do site).
export const MARCAS_GARANTIA = ["Brastemp", "Consul", "Electrolux", "LG"];

// Logomarcas: salve o arquivo oficial em public/img/marcas/<arquivo> (ex.: brastemp.svg ou agratto.png).
// Enquanto o arquivo não existir, o site mostra o nome na cor da marca.
export const MARCAS_INFO = {
  Brastemp: { arquivo: "brastemp.svg", cor: "#1d1d1b" },
  Consul: { arquivo: "consul.png", cor: "#0075c9" },
  Electrolux: { arquivo: "electrolux.svg", cor: "#011e41" },
  LG: { arquivo: "lg.svg", cor: "#a50034" },
  Philco: { arquivo: "philco.svg", cor: "#004b93" },
  "Britânia": { arquivo: "britania.svg", cor: "#e30613" },
  Mondial: { arquivo: "mondial.svg", cor: "#d71920" },
  Agratto: { arquivo: "agratto.png", cor: "#0058a3" },
  Ventisol: { arquivo: "ventisol.png", cor: "#0057a8" },
  Elgin: { arquivo: "elgin.png", cor: "#00427a" },
  EOS: { arquivo: "eos.png", cor: "#1d1d1b" },
  Latina: { arquivo: "latina.png", cor: "#0072bc" },
};

export const PECAS = {
  titulo: "Venda de peças originais e compatíveis",
  texto: [
    "Na EletroGás, você encontra peças para geladeiras, máquinas de lavar, freezers, ar-condicionado, ventiladores, purificadores de água e diversos eletrodomésticos.",
    "Trabalhamos com peças originais e compatíveis de diferentes marcas e modelos.",
  ],
  chamada: "Precisa de alguma peça?",
  chamadaTexto: "Informe a marca e o modelo do seu aparelho e consulte nossa disponibilidade pelo WhatsApp.",
  // TODO: a foto inferior direita (balcao) pode ser trocada por uma foto do estoque organizado
  fotos: ["entrada", "ventiladores", "conectores", "balcao"],
};

export const SOBRE = {
  titulo: "Sobre a EletroGás",
  texto: [
    "A EletroGás é uma empresa especializada em assistência técnica de eletrodomésticos, refrigeração e climatização, localizada em Paracatu/MG.",
    "Atuamos com manutenção, consertos, instalações e venda de peças originais e compatíveis, atendendo clientes de Paracatu e região.",
    "Somos assistência técnica autorizada de diversas marcas e buscamos oferecer um atendimento de qualidade, com profissionalismo, transparência e compromisso com a satisfação dos nossos clientes.",
  ],
};

// Avaliações do Google — adicione ou edite aqui.
export const AVALIACOES = [
  { nome: "Maria Aparecida", nota: 5, texto: "Atendimento excelente! Trouxe minha geladeira com defeito e em poucos dias já estava funcionando perfeitamente. Muito profissionais!" },
  { nome: "José Henrique", nota: 5, texto: "Ótimo serviço. Consertaram minha lavadora rapidinho e com preço justo. Recomendo muito a EletroGás!" },
  { nome: "Carla Mendes", nota: 5, texto: "Fui bem atendida desde o primeiro contato. Pessoal educado e honesto. Já indiquei para toda a família." },
  { nome: "Roberto Silva", nota: 5, texto: "Melhor assistência técnica de Paracatu! Instalaram meu ar-condicionado de forma rápida e com garantia. Serviço de qualidade." },
  { nome: "Ana Luiza", nota: 5, texto: "Comprei peças para minha lavadora aqui, me ajudaram a encontrar a peça certa. Atendimento atencioso e preço bom!" },
  { nome: "Paulo Drummond", nota: 5, texto: "Consertaram meu micro-ondas que parecia sem jeito. Voltou a funcionar igual a novo. Parabéns pela competência!" },
  { nome: "Fernanda Costa", nota: 5, texto: "Super recomendo! Chamei para fazer a manutenção do meu ar e o serviço foi impecável. Voltarei sempre que precisar." },
];

export const FAQ = [
  ["Vocês são assistência técnica autorizada?", "Sim, somos autorizados de diversas marcas, como Brastemp, Consul, Electrolux, LG, Philco, Britânia, Mondial, Agratto, Ventisol, Elgin, EOS e Latina."],
  ["Atendem em casa e empresas?", "Sim. Atendemos residências, comércios, condomínios e empresas em Paracatu e região. O atendimento depende da disponibilidade de agenda e da localidade."],
  ["Como solicito um atendimento?", "Pelo formulário desta página ou direto no WhatsApp. Informe o produto, a marca, o modelo e o defeito."],
  ["Vendem peças?", "Sim, peças originais e compatíveis. Chame no WhatsApp com o modelo do aparelho. Os produtos estão sujeitos à disponibilidade em estoque."],
  ["O atendimento técnico tem taxa de visita?", "A taxa de visita pode variar conforme o equipamento, a localidade e o tipo de atendimento. Para saber as condições e valores, entre em contato pelo WhatsApp."],
  ["Qual o horário de atendimento?", "Segunda a sexta, das 08h às 18h, e sábado, das 08h às 12h."],
];

export const MENU = [["Serviços","#servicos"],["Catálogo","#catalogo"],["Marcas","#marcas"],["Peças","#pecas"],["Sobre","#sobre"],["Contato","#contato"]];

// Categorias do catálogo (as mesmas dos serviços + Peças). Usadas no painel e na vitrine.
export const CATEGORIAS_CATALOGO = [...SERVICOS.map((s) => s.titulo), "Peças"];
