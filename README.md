# OBVA-Capanema | Observatório do Comércio Varejista

Página do projeto de pesquisa e extensão **OBVA-Capanema**, da Universidade Federal Rural da Amazônia (UFRA), campus Capanema-PA. O projeto reúne discentes de Ciências Contábeis e de Administração, sob orientação do Prof. Dr. Jaime Viana de Sousa, para produzir dados sobre o varejo local e devolvê-los a comerciantes e consumidores.

É uma página estática (HTML, CSS e JavaScript simples), sem servidor, sem cookies e sem rastreadores. As fontes ficam no próprio site.

## Arquivos

| Arquivo | Para que serve |
|---|---|
| `index.html` | Página principal |
| `painel.html`, `painel.js` | Painel de dados: visão Geral e um painel por segmento (consumidores e lojistas), com opção de salvar em PDF |
| `consumidores.html`, `consumidores.js` | Painel só dos consumidores (Geral e um por segmento), com opção de salvar em PDF |
| `dados.js` | Números do painel (contagens agrupadas por segmento) |
| `destaques.js` | Cartões de resultados-chave da página inicial (leem o `dados.js`) e o botão que baixa cada um como imagem PNG |
| `resultados.js` | Contas compartilhadas sobre o `dados.js` (usadas pelos cartões da home) |
| `revista.js`, `revista.css` | Leitor do boletim dentro da página inicial: virada de página em 3D, som de folha sintetizado no navegador (sem arquivo de áudio), toque, arrastar, lupa e versão em texto. No celular, uma página por vez |
| `boletim/` | As 8 páginas do boletim oficial em WebP (`pagina-1.webp` a `pagina-8.webp`) e o PDF leve para baixar. Para trocar o boletim, substitua esses arquivos e ajuste os textos em `revista.js` |
| `config.js` | Links dos formulários, boletim, painel e contato |
| `privacidade.html` | Política de privacidade (LGPD), termos de uso e direitos autorais |
| `style.css`, `app.js`, `theme.js`, `particles.js` | Visual e comportamento |
| `fonts/` | Fontes Inter e Space Grotesk, com suas licenças |
| `LICENSE` | Licença do código (MIT) |
| `SECURITY.md` | Como relatar um problema de segurança |

## Como atualizar

- **Links e contato:** edite o `config.js`. Os links dos formulários devem começar com `https://` e terminar em `/viewform`.
- **Números do painel:** edite o `dados.js`. O topo do arquivo explica o formato, e a visão Geral soma os segmentos sozinha.
- Para atualizar pelo GitHub, abra o arquivo, clique no lápis e salve. O site é atualizado em poucos minutos.

## Uso do conteúdo e contato

O código está sob licença MIT (veja `LICENSE`). Textos, dados, boletins, cartilhas e a identidade visual do projeto são **todos os direitos reservados**. Ao citar, indique a fonte: *OBVA-Capanema / UFRA, campus Capanema*. Para reproduzir ou adaptar o material por inteiro, peça autorização.

Contato: **obva.capanema@gmail.com**
