# Site EletroGás (React + Vite)

## Como rodar
1. Instale o Node.js (versão 18 ou mais nova).
2. No terminal, dentro desta pasta:
   - `npm install`  (só na primeira vez)
   - `npm run dev`  (abre o site para editar, endereço mostrado no terminal)
   - `npm run build` (gera a pasta `dist/` pronta para publicar)

## Onde mexer (mapa do projeto)
| O que você quer mudar | Arquivo |
|---|---|
| Telefones, e-mail, endereço, horários, links, textos, serviços, marcas, perguntas frequentes, avaliações | `src/data.js` |
| Trocar fotos | substitua os arquivos em `public/img/` (mesmo nome) |
| Cores e tamanhos | `src/styles.css` (variáveis no começo, em `:root`) |
| Ordem das seções | `src/App.jsx` |
| Layout de uma seção | `src/components/<Seção>.jsx` |
| Ícone do WhatsApp e link do WhatsApp | `src/utils.jsx` |
| Título e descrição para o Google (SEO) | `index.html` |

## Configurar o catálogo (Supabase) — fazer uma vez
1. Crie uma conta grátis em supabase.com e um projeto novo.
2. Menu **SQL Editor** > New query > cole o conteúdo de `supabase/setup.sql` > Run.
3. Menu **Authentication > Users > Add user**: crie o e-mail e a senha do administrador.
4. Menu **Authentication > Sign In / Providers**: desligue a opção de permitir novos cadastros (senão qualquer pessoa poderia criar conta e editar o catálogo).
5. Menu **Project Settings > API**: copie a "Project URL" e a chave "anon public".
6. Copie `.env.example` para `.env` e cole as duas informações. Reinicie o `npm run dev`.
7. Acesse `http://localhost:5173/#/admin`, entre com o e-mail e a senha e cadastre os produtos.
Ao publicar o site, informe essas mesmas duas variáveis (VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY) no serviço de hospedagem.

Enquanto o `.env` não estiver preenchido, o site funciona normalmente, só sem a seção de catálogo.

## Arquivos do catálogo
| Arquivo | Para que serve |
|---|---|
| `src/components/Catalogo.jsx` | Vitrine pública com filtro por categoria e botão de WhatsApp em cada item |
| `src/admin/` | Painel do administrador: `Login`, `FormProduto` (cadastrar/editar), `ListaProdutos` (editar/excluir), `Admin` (junta tudo) |
| `src/lib/produtos.js` | Listar, salvar, excluir produtos e enviar foto |
| `src/lib/supabase.js` | Conexão com o Supabase |
| `supabase/setup.sql` | Cria a tabela e as regras de segurança |
| `CATEGORIAS_CATALOGO` em `src/data.js` | Categorias dos produtos |

## Seções (um arquivo para cada)
Cabecalho, Hero (topo), Servicos, Marcas, Pecas, Sobre, Avaliacoes, Formulario, Perguntas, Contato, Rodape.

## Pendências
- `AVALIACOES` em `src/data.js`: cole as avaliações do Google (nome, nota, texto).
- `SOBRE.texto` em `src/data.js`: texto provisório, trocar pela história da empresa.
