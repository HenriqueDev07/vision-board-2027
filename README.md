# 2027 — O ano em construção

Quadro de visão interativo de Samuel Henrique para 2027, criado para o concurso «Handshake AI Skills Studio X OpenAI — 2027 Vision Board Challenge».

**Site publicado:** https://henriquedev07.github.io/vision-board-2027/

## O que tem

- Doze cenas concretas de 2027, desenhadas em SVG e feitas para arrastar com o rato, o dedo ou o teclado.
- Posições guardadas no `localStorage`; botões para baralhar e repor.
- Versão em português de Portugal e versão inglesa.
- Secção «Como este quadro foi feito com o ChatGPT», com os prompts e as decisões humanas.
- Sem bibliotecas, sem imagens de banco e sem pedidos a serviços externos.

## Estrutura

- `public/` — código-fonte do site (HTML, CSS, JavaScript, favicon e fontes).
- `docs/` — versão estática publicada pelo GitHub Pages em `main` → `/docs`.
- `cover/2027-vision-board-cover.png` — imagem de capa 1200×630 para a submissão.
- `public/assets/og-cover.jpg` — a mesma capa em JPG, usada nas metas de partilha.

## Atualizar o site

Depois de alterar os ficheiros em `public/`, copia-os para `docs/` e mantém em `docs/index.html` os endereços canónicos e de partilha apontados para `https://henriquedev07.github.io/vision-board-2027/`.
