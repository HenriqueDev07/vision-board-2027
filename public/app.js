/* ==========================================================================
   2027 — O ano em construção
   JavaScript sem dependências: cenas, língua, arrasto, teclado e localStorage.
   ========================================================================== */
(() => {
  "use strict";

  /* ------------------------------------------------------------------------
     Utilitários
     ------------------------------------------------------------------------ */
  const root = document.documentElement;
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
  const clone = (obj) => JSON.parse(JSON.stringify(obj));

  function readStore(key) {
    try { return window.localStorage.getItem(key); } catch (err) { return null; }
  }
  function writeStore(key, value) {
    try { window.localStorage.setItem(key, value); return true; } catch (err) { return false; }
  }
  function removeStore(key) {
    try { window.localStorage.removeItem(key); } catch (err) { /* sem problema */ }
  }

  const LANG_KEY = "vb27.lang.v1";
  const POS_KEY = "vb27.positions.v2";
  const ART_MIN = 1180;
  const ART_HEIGHT = 1180;

  const C = {
    coral: "#FF6A43",
    lime: "#D8FF3E",
    cobalt: "#2743F0",
    cobaltInk: "#1F35D8",
    butter: "#FFD35A",
    sky: "#8FDDFF",
    violet: "#C5B3FF",
    paper: "#F4F0E6",
    sheet: "#FFFDF7",
    ink: "#15151A",
    muted: "#5B574F"
  };

  const CAT_COLORS = {
    study: "#FF7A4D",
    body: "#C7F52D",
    money: "#FFD35A",
    vida: "#C5B3FF"
  };

  /* ------------------------------------------------------------------------
     Dicionário PT-PT / EN
     ------------------------------------------------------------------------ */
  const DICT = {
    "meta.title": { pt: "2027 — O ano em construção | Samuel Henrique", en: "2027 — The year we build | Samuel Henrique" },
    "meta.desc": {
      pt: "O quadro de visão interativo de Samuel Henrique para 2027: quatro frentes, doze cenas e um quadro que se monta com as mãos.",
      en: "Samuel Henrique's interactive 2027 vision board: four fronts, twelve scenes and a board you put together by hand."
    },
    "skip": { pt: "Saltar para o conteúdo", en: "Skip to content" },
    "brand.aria": { pt: "Samuel Henrique — 2027, voltar ao início", en: "Samuel Henrique — 2027, back to top" },
    "nav.aria": { pt: "Principal", en: "Main" },
    "nav.board": { pt: "O quadro", en: "The board" },
    "nav.process": { pt: "Processo", en: "Process" },
    "nav.lang": { pt: "Idioma", en: "Language" },

    "hero.meta1": { pt: "Quadro de visão · Nº 01", en: "Vision board · No. 01" },
    "hero.meta2": { pt: "Coimbra, Portugal · 40°12′N", en: "Coimbra, Portugal · 40°12′N" },
    "hero.meta3": { pt: "4 frentes · 12 cenas · 1 ano", en: "4 fronts · 12 scenes · 1 year" },
    "hero.eyebrow": { pt: "Samuel Henrique, 19 · Engenharia Biomédica, ISEC", en: "Samuel Henrique, 19 · Biomedical Engineering, ISEC" },
    "hero.aria": { pt: "2027 não se prevê. Constrói-se.", en: "2027 isn't predicted. It's built." },
    "hero.line1": { pt: "não se prevê.", en: "isn't predicted." },
    "hero.line2": { pt: "Constrói-se.", en: "It's built." },
    "hero.leadHtml": {
      pt: "O plano de <strong>Samuel Henrique</strong> para um ano que não fica no papel: quatro frentes, doze cenas e um quadro que se monta com as mãos.",
      en: "<strong>Samuel Henrique</strong>'s plan for a year that won't stay on paper: four fronts, twelve scenes and a board you put together by hand."
    },
    "hero.note": { pt: "Arrasta. Baralha. Repõe.", en: "Drag. Shuffle. Reset." },
    "hero.cta1": { pt: "Montar o quadro", en: "Build the board" },
    "hero.cta2": { pt: "Como foi feito com IA", en: "How AI helped" },
    "hero.badgeAria": { pt: "Selo: 4 frentes, 12 cenas, 365 dias", en: "Badge: 4 fronts, 12 scenes, 365 days" },
    "hero.badgeText": { pt: "4 FRENTES · 12 CENAS · 365 DIAS · ", en: "4 FRONTS · 12 SCENES · 365 DAYS · " },
    "hero.foot1": { pt: "Arrasta para entrar", en: "Drag to begin" },
    "hero.foot2": { pt: "Feito em Coimbra · 2027", en: "Made in Coimbra · 2027" },

    "cats.study": { pt: "Estudo", en: "Study" },
    "cats.body": { pt: "Corpo", en: "Body" },
    "cats.money": { pt: "Dinheiro", en: "Money" },
    "cats.vida": { pt: "Vida", en: "Life" },

    "board.label": { pt: "01 / O quadro", en: "01 / The board" },
    "board.aria": { pt: "Quadro de visão 2027 interativo", en: "Interactive 2027 vision board" },
    "board.titleHtml": { pt: "Doze cenas.<br><em>Um ano.</em>", en: "Twelve scenes.<br><em>One year.</em>" },
    "board.intro": {
      pt: "Cada peça é um momento concreto de 2027. Arrasta-a, aproxima-a do que queres e deixa o resto para depois. O teu quadro fica guardado neste dispositivo.",
      en: "Each piece is a concrete moment from 2027. Drag it, pull it closer to what you want and leave the rest for later. Your board is saved on this device."
    },
    "howto.mouseHtml": { pt: "<strong>Rato</strong> — arrasta a peça inteira.", en: "<strong>Mouse</strong> — drag the whole piece." },
    "howto.touchHtml": {
      pt: "<strong>Dedo</strong> — usa o ícone de pega ou mantém a peça premida.",
      en: "<strong>Finger</strong> — use the grip icon or press and hold a piece."
    },
    "howto.keysHtml": {
      pt: "<strong>Teclado</strong> — setas para mover; Shift + setas para saltar; Enter traz para a frente.",
      en: "<strong>Keyboard</strong> — arrows to move; Shift + arrows to jump; Enter brings a piece to the front."
    },
    "legend.aria": { pt: "As quatro frentes do ano", en: "The four fronts of the year" },
    "board.saved": { pt: "Guardado neste dispositivo", en: "Saved on this device" },
    "board.savedNow": { pt: "Guardado agora", en: "Saved just now" },
    "board.saveFail": { pt: "Não foi possível guardar neste navegador.", en: "Could not save in this browser." },
    "board.statusAria": { pt: "Estado do quadro", en: "Board status" },
    "board.countAll": { pt: "{n} peças no lugar", en: "{n} pieces in place" },
    "board.countOne": { pt: "1 peça fora do lugar", en: "1 piece out of place" },
    "board.countSome": { pt: "{n} peças fora do lugar", en: "{n} pieces out of place" },
    "board.shuffle": { pt: "Baralhar", en: "Shuffle" },
    "board.reset": { pt: "Repor", en: "Reset" },
    "board.shuffleAria": { pt: "Baralhar as peças do quadro", en: "Shuffle the board pieces" },
    "board.resetAria": { pt: "Repor o quadro na posição original", en: "Reset the board to its original layout" },
    "board.liveShuffled": { pt: "Peças baralhadas. Arrasta-as para montar o teu quadro.", en: "Pieces shuffled. Drag them to build your board." },
    "board.liveReset": { pt: "Quadro original reposto.", en: "Original board restored." },
    "board.livePlaced": { pt: "nova posição guardada.", en: "new position saved." },
    "board.liveFront": { pt: "trazida para a frente.", en: "brought to the front." },
    "board.dirLeft": { pt: "movida para a esquerda", en: "moved left" },
    "board.dirRight": { pt: "movida para a direita", en: "moved right" },
    "board.dirUp": { pt: "movida para cima", en: "moved up" },
    "board.dirDown": { pt: "movida para baixo", en: "moved down" },
    "board.roledesc": { pt: "peça do quadro", en: "board piece" },
    "board.pieceOf": { pt: "Peça {n} de 12.", en: "Piece {n} of 12." },
    "board.grip": { pt: "Arrasta esta peça", en: "Drag this piece" },
    "board.localNote": {
      pt: "Só existe neste dispositivo. Nada é enviado para servidores.",
      en: "It only lives on this device. Nothing is sent to a server."
    },

    "process.label": { pt: "02 / O processo", en: "02 / The process" },
    "process.titleHtml": {
      pt: "Como este quadro foi feito <em>com o ChatGPT.</em>",
      en: "How this board was made <em>with ChatGPT.</em>"
    },
    "process.intro": {
      pt: "O ChatGPT foi parceiro de ideação, escrita e crítica — não foi piloto automático. As datas, as cenas e a voz são meus. Estes foram os prompts que mais mudaram o resultado.",
      en: "ChatGPT was a partner for ideas, writing and critique — not an autopilot. The dates, the scenes and the voice are mine. These are the prompts that changed the result most."
    },
    "process.stamp": { pt: "IA assiste · eu decido", en: "AI assists · I decide" },
    "process.resultLabel": { pt: "O que mudou:", en: "What changed:" },
    "process.p1.tag": { pt: "Contexto", en: "Context" },
    "process.p1.prompt": {
      pt: "“Tenho 19 anos, estudo Engenharia Biomédica no ISEC e quero um quadro de visão para 2027 que não pareça um template. Propõe quatro frentes e doze cenas concretas, com datas e números.”",
      en: "“I'm 19, I study Biomedical Engineering at ISEC and I want a 2027 vision board that doesn't look like a template. Give me four fronts and twelve concrete scenes, with dates and numbers.”"
    },
    "process.p1.result": {
      pt: "Apareceram as quatro frentes e a regra que ficou: cada peça tem de ser uma cena, não uma intenção.",
      en: "The four fronts appeared, and so did the rule that stayed: each piece must be a scene, not an intention."
    },
    "process.p2.tag": { pt: "Voz", en: "Voice" },
    "process.p2.prompt": {
      pt: "“Reescreve as doze cenas em português de Portugal, com frases curtas e concretas. Tira palavras como «foco», «mindset» e «sucesso». Cada peça tem de se passar num sítio e num momento.”",
      en: "“Rewrite the twelve scenes in European Portuguese, with short, concrete sentences. Cut words like ‘focus’, ‘mindset’ and ‘success’. Each piece must happen somewhere, at some moment.”"
    },
    "process.p2.result": {
      pt: "Os títulos ficaram mais afiados. O texto passou a soar como eu, não como um cartaz de motivação.",
      en: "The titles got sharper. The copy started to sound like me, not like a motivational poster."
    },
    "process.p3.tag": { pt: "Interação", en: "Interaction" },
    "process.p3.prompt": {
      pt: "“Ajuda-me a desenhar a interação: as peças têm de se arrastar com o rato e com o dedo, guardar a posição no navegador e funcionar só com o teclado. Dá-me textos curtos para baralhar, repor e guardar.”",
      en: "“Help me design the interaction: pieces must drag with a mouse and a finger, save their position in the browser and work with the keyboard alone. Give me short labels for shuffle, reset and save.”"
    },
    "process.p3.result": {
      pt: "O quadro ganhou o gesto de pegar, baralhar e repor. No telemóvel, a peça agarra-se pelo ícone de pega ou mantendo-a premida, para a página continuar a rolar.",
      en: "The board gained the gesture of grabbing, shuffling and resetting. On a phone, a piece is grabbed by its grip icon or by holding it, so the page keeps scrolling."
    },
    "process.p4.tag": { pt: "Crítica", en: "Critique" },
    "process.p4.prompt": {
      pt: "“Age como júri: o que é que neste site parece genérico, o que não se percebe num ecrã de 360 px e o que falta para ser memorável? Sê específico e prioriza.”",
      en: "“Act as the jury: what in this site feels generic, what is hard to read on a 360 px screen, and what is missing to make it memorable? Be specific and prioritise.”"
    },
    "process.p4.result": {
      pt: "Cortei ornamento, aumentei contrastes e simplifiquei o quadro no telemóvel. Ficou uma grelha editorial, cenas desenhadas em código e um quadro que se pode estragar e voltar a montar.",
      en: "I cut ornament, raised contrast and simplified the board on phones. What remained: an editorial grid, scenes drawn in code and a board you can mess up and put back together."
    },
    "process.captionsLabel": { pt: "Resultado real do pedido ao ChatGPT", en: "The actual result of the request to ChatGPT" },
    "process.captionsTitle": { pt: "Oito legendas para oito peças.", en: "Eight captions for eight pieces." },
    "process.captionsIntro": {
      pt: "Pedido ao ChatGPT: oito legendas curtas, em português de Portugal, para oito peças do quadro. Estas são as oito frases que escreveu, tal como ficaram, e estão nas peças correspondentes. O resto do trabalho — a estrutura, o HTML, o CSS, o JavaScript e as cenas SVG — foi feito em código.",
      en: "Request to ChatGPT: eight short captions, in European Portuguese, for eight pieces of the board. These are the eight sentences it wrote, exactly as they stand, and they appear on the matching pieces. The rest of the work — the structure, HTML, CSS, JavaScript and the SVG scenes — was done in code."
    },
    "process.humanTitle": { pt: "O que ficou humano", en: "What stayed human" },
    "process.human1": { pt: "Escolher as cadeiras, as datas e o que dizer.", en: "Choosing the classes, the dates and what to say." },
    "process.human2": { pt: "Cortar o que soava a frase de motivação.", en: "Cutting whatever sounded like a motivational poster." },
    "process.human3": { pt: "Testar no telemóvel, no computador e só com o teclado.", en: "Testing on a phone, on a desktop and with the keyboard alone." },
    "process.craftTitle": { pt: "Feito à mão, em código.", en: "Hand-built, in code." },
    "process.craft": {
      pt: "No dia a dia é C. Para este quadro: HTML, CSS, JavaScript e SVG, sem bibliotecas, sem imagens de banco, sem contas para criar. As fontes ficam no próprio site.",
      en: "Day to day it's C. For this board: HTML, CSS, JavaScript and SVG, no libraries, no stock images, no accounts to create. The fonts live on the site itself."
    },
    "process.chip1": { pt: "0 dependências", en: "0 dependencies" },
    "process.chip2": { pt: "0 imagens de stock", en: "0 stock images" },
    "process.chip3": { pt: "100% código", en: "100% code" },

    "footer.builtBy": { pt: "Feito por Samuel Henrique, em Coimbra.", en: "Made by Samuel Henrique, in Coimbra." },
    "footer.top": { pt: "Voltar ao topo", en: "Back to top" },
    "footer.contest": {
      pt: "Criado para o concurso «Handshake AI Skills Studio X OpenAI — 2027 Vision Board Challenge».",
      en: "Created for the «Handshake AI Skills Studio X OpenAI — 2027 Vision Board Challenge» competition."
    },
    "footer.colophon": {
      pt: "HTML, CSS e JavaScript. Sem dependências, sem imagens de banco.",
      en: "HTML, CSS and JavaScript. No dependencies, no stock images."
    }
  };

  let lang = "pt";
  const t = (key, nextLang = lang) => (DICT[key] ? DICT[key][nextLang] : key);

  /* ------------------------------------------------------------------------
     Cenas desenhadas em SVG (sem imagens externas)
     ------------------------------------------------------------------------ */
  const sceneSd = (l) => {
    const dateLabel = l === "pt" ? "5 JAN · 09H00" : "5 JAN · 09:00";
    return `
    <svg viewBox="0 0 300 122" aria-hidden="true" focusable="false">
      <line x1="8" y1="109" x2="292" y2="109" stroke="var(--ink)" stroke-width="2" stroke-linecap="round"/>
      <g transform="rotate(-4 110 62)">
        <rect x="53" y="18" width="126" height="88" rx="4" fill="#000" opacity=".13"/>
        <rect x="48" y="12" width="126" height="88" rx="4" fill="${C.sheet}" stroke="${C.ink}" stroke-width="1.8"/>
        <text x="58" y="28" font-family="'DM Mono', monospace" font-size="8.4" font-weight="500" fill="${C.ink}" letter-spacing=".07em">${dateLabel}</text>
        <line x1="58" y1="35" x2="164" y2="35" stroke="${C.ink}" stroke-width="1" stroke-dasharray="2 3" opacity=".5"/>
        <path d="M96 52 H112 A16 16 0 0 1 112 84 H96 Z" fill="${C.coral}" stroke="${C.ink}" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M72 60 H96 M72 76 H96 M128 68 H152" fill="none" stroke="${C.ink}" stroke-width="2.2" stroke-linecap="round"/>
        <circle cx="72" cy="60" r="2.4" fill="${C.ink}"/><circle cx="72" cy="76" r="2.4" fill="${C.ink}"/>
        <circle cx="152" cy="68" r="2.9" fill="${C.cobalt}"/>
        <text x="58" y="94" font-family="'DM Mono', monospace" font-size="6.6" fill="${C.muted}" letter-spacing=".06em">A · B → S</text>
      </g>
      <circle cx="242" cy="43" r="30" fill="${C.cobalt}" stroke="${C.ink}" stroke-width="2.4"/>
      <g stroke="${C.paper}" stroke-width="2.5" stroke-linecap="round">
        <line x1="242" y1="43" x2="242" y2="24"/>
        <line x1="242" y1="43" x2="229" y2="43"/>
      </g>
      <circle cx="242" cy="43" r="3.2" fill="${C.paper}"/>
      <g fill="${C.paper}">
        <circle cx="242" cy="20" r="1.5"/><circle cx="265" cy="43" r="1.5"/><circle cx="242" cy="66" r="1.5"/><circle cx="219" cy="43" r="1.5"/>
      </g>
      <g transform="rotate(28 250 92)">
        <rect x="222" y="86" width="62" height="9" rx="1.5" fill="${C.butter}" stroke="${C.ink}" stroke-width="1.8"/>
        <path d="M222 86 L210 90.5 L222 95 Z" fill="${C.ink}"/>
        <rect x="270" y="86" width="9" height="9" fill="${C.coral}" stroke="${C.ink}" stroke-width="1.8"/>
      </g>
      <path d="M174 100 H190 M174 105 H184" stroke="var(--ink)" stroke-width="2" stroke-linecap="round" opacity=".45"/>
    </svg>`;
  };

  const sceneTreino = (l) => {
    const bottom = l === "pt" ? "SEM SALTOS" : "NO JUMPING";
    return `
    <svg viewBox="0 0 300 122" aria-hidden="true" focusable="false">
      <circle cx="242" cy="58" r="24" fill="${C.coral}"/>
      <g stroke="${C.ink}" stroke-width="2" stroke-linecap="round">
        <line x1="242" y1="23" x2="242" y2="15"/><line x1="267" y1="33" x2="273" y2="27"/>
        <line x1="277" y1="58" x2="286" y2="58"/><line x1="217" y1="33" x2="211" y2="27"/>
      </g>
      <rect x="188" y="8" width="100" height="78" rx="4" fill="none" stroke="${C.ink}" stroke-width="2.2"/>
      <line x1="238" y1="8" x2="238" y2="86" stroke="${C.ink}" stroke-width="2.2"/>
      <line x1="188" y1="48" x2="288" y2="48" stroke="${C.ink}" stroke-width="2.2"/>
      <rect x="14" y="12" width="92" height="25" rx="12.5" fill="${C.ink}"/>
      <text x="60" y="28.5" text-anchor="middle" font-family="'DM Mono', monospace" font-size="10" font-weight="500" fill="${C.lime}" letter-spacing=".06em">08:00</text>
      <line x1="10" y1="106" x2="290" y2="106" stroke="${C.ink}" stroke-width="2.6" stroke-linecap="round"/>
      <rect x="34" y="101" width="222" height="10" rx="5" fill="${C.ink}"/>
      <path d="M52 48 H82 M58 40 H76" stroke="${C.ink}" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="72" cy="70" r="10.5" fill="${C.ink}"/>
      <path d="M84 74 L208 94" stroke="${C.ink}" stroke-width="9" stroke-linecap="round"/>
      <path d="M99 78 L108 100" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>
      <path d="M207 94 L225 102" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>
      <text x="292" y="118" text-anchor="end" font-family="'DM Mono', monospace" font-size="7.2" font-weight="500" fill="var(--muted)" letter-spacing=".09em">${bottom}</text>
    </svg>`;
  };

  const sceneGanhos = (l) => `
    <svg viewBox="0 0 300 122" aria-hidden="true" focusable="false">
      <g font-family="'DM Mono', monospace" font-size="6.8" font-weight="500" fill="var(--muted)" letter-spacing=".08em">
        <text x="6" y="42">${l === "pt" ? "REMOTO" : "REMOTE"}</text>
        <text x="6" y="53">${l === "pt" ? "SITES" : "WEBSITES"}</text>
        <text x="6" y="64">${l === "pt" ? "AUTOMAÇÃO" : "AUTOMATION"}</text>
      </g>
      <g transform="rotate(-3 150 60)">
        <rect x="72" y="14" width="166" height="106" rx="6" fill="#000" opacity=".16"/>
        <path d="M66 10 H234 V108 L222 114 L210 108 L198 114 L186 108 L174 114 L162 108 L150 114 L138 108 L126 114 L114 108 L102 114 L90 108 L78 114 L66 108 Z" fill="${C.sheet}" stroke="${C.ink}" stroke-width="1.8" stroke-linejoin="round"/>
        <text x="82" y="28" font-family="'DM Mono', monospace" font-size="7.8" font-weight="500" fill="${C.muted}" letter-spacing=".07em">${l === "pt" ? "EXTRATO · MARÇO 2027" : "STATEMENT · MARCH 2027"}</text>
        <line x1="82" y1="36" x2="218" y2="36" stroke="${C.ink}" stroke-width="1" stroke-dasharray="2 3" opacity=".5"/>
        <text x="150" y="65" text-anchor="middle" font-family="'Instrument Serif', Georgia, serif" font-size="34" fill="${C.ink}">500,00 €</text>
        <rect x="108" y="74" width="84" height="18" rx="9" fill="${C.lime}" stroke="${C.ink}" stroke-width="1.6"/>
        <text x="150" y="86.4" text-anchor="middle" font-family="'DM Mono', monospace" font-size="7.2" font-weight="500" fill="${C.ink}" letter-spacing=".08em">${l === "pt" ? "META BATIDA" : "GOAL HIT"}</text>
        <line x1="82" y1="99" x2="142" y2="99" stroke="${C.ink}" stroke-width="2" opacity=".3"/>
        <line x1="82" y1="103" x2="122" y2="103" stroke="${C.ink}" stroke-width="2" opacity=".18"/>
      </g>
      <g transform="rotate(9 248 94)">
        <circle cx="248" cy="94" r="23" fill="${C.coral}" stroke="${C.ink}" stroke-width="2.4"/>
        <circle cx="248" cy="94" r="18" fill="none" stroke="${C.ink}" stroke-width="1" stroke-dasharray="2 2.6"/>
        <text x="248" y="100" text-anchor="middle" font-family="'Instrument Serif', Georgia, serif" font-style="italic" font-size="21" fill="${C.ink}">+€</text>
      </g>
    </svg>`;

  const sceneIa = (l) => `
    <svg viewBox="0 0 300 122" aria-hidden="true" focusable="false">
      <rect x="10" y="8" width="280" height="26" rx="13" fill="none" stroke="var(--line)" stroke-width="1.4"/>
      <circle cx="26" cy="21" r="4" fill="${C.lime}"/>
      <text x="38" y="24.5" font-family="'DM Mono', monospace" font-size="7.8" fill="var(--muted)" letter-spacing=".06em">${l === "pt" ? "AVALIAR RESPOSTA" : "EVALUATE ANSWER"}</text>
      <text x="266" y="24.5" text-anchor="end" font-family="'DM Mono', monospace" font-size="7.8" fill="${C.lime}">01:47</text>
      <rect x="10" y="44" width="126" height="68" rx="8" fill="none" stroke="var(--line)" stroke-width="1.4"/>
      <text x="22" y="61" font-family="'DM Mono', monospace" font-size="7.2" fill="var(--muted)" letter-spacing=".1em">${l === "pt" ? "MODELO A" : "MODEL A"}</text>
      <path d="M22 73 H96 M22 81 H112 M22 89 H74" fill="none" stroke="var(--ink)" stroke-width="4" stroke-linecap="round" opacity=".72"/>
      <circle cx="120" cy="93" r="9" fill="none" stroke="${C.coral}" stroke-width="2"/>
      <path d="M116 93 l3 3 l6 -6" fill="none" stroke="${C.coral}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="146" y="44" width="144" height="68" rx="8" fill="${C.lime}"/>
      <text x="158" y="61" font-family="'DM Mono', monospace" font-size="7.2" font-weight="500" fill="${C.ink}" letter-spacing=".1em">${l === "pt" ? "MODELO B · OK" : "MODEL B · OK"}</text>
      <path d="M158 73 H254 M158 81 H274 M158 89 H222" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round" opacity=".8"/>
      <circle cx="271" cy="93" r="9" fill="${C.ink}"/>
      <path d="M267 93 l3 3 l6 -6" fill="none" stroke="${C.lime}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;

  const sceneExames = (l) => {
    const tickets = l === "pt"
      ? [
          { x: 6, rot: -1.6, date: "07 JAN", lines: ["Interfaces e", "Periféricos"], top: C.coral },
          { x: 157, rot: 1.2, date: "18 JAN", lines: ["Análise", "Matemática 1"], top: C.lime },
          { x: 308, rot: -1.1, date: "20 JAN", lines: ["Álgebra", "Linear"], top: C.butter }
        ]
      : [
          { x: 6, rot: -1.6, date: "07 JAN", lines: ["Interfaces &", "Peripherals"], top: C.coral },
          { x: 157, rot: 1.2, date: "18 JAN", lines: ["Mathematical", "Analysis 1"], top: C.lime },
          { x: 308, rot: -1.1, date: "20 JAN", lines: ["Linear", "Algebra"], top: C.butter }
        ];
    const body = tickets.map((tk) => {
      const subject = tk.lines.map((line, i) =>
        `<text x="${tk.x + 12}" y="${62 + i * 12.5}" font-family="'Manrope', Arial, sans-serif" font-weight="700" font-size="11" fill="${C.ink}">${line}</text>`
      ).join("");
      return `
      <g transform="rotate(${tk.rot} ${tk.x + 69} 61)">
        <rect x="${tk.x + 3}" y="13" width="138" height="102" rx="6" fill="#000" opacity=".22"/>
        <rect x="${tk.x}" y="10" width="138" height="102" rx="6" fill="${C.paper}"/>
        <path d="M${tk.x + 6} 10 H${tk.x + 132} A6 6 0 0 1 ${tk.x + 138} 16 V17 H${tk.x} V16 A6 6 0 0 1 ${tk.x + 6} 10 Z" fill="${tk.top}"/>
        <text x="${tk.x + 12}" y="39" font-family="'Instrument Serif', Georgia, serif" font-size="23" fill="${C.ink}">${tk.date}</text>
        <circle cx="${tk.x + 122}" cy="32" r="4.6" fill="none" stroke="${C.ink}" stroke-width="1.4"/>
        <line x1="${tk.x + 12}" y1="46" x2="${tk.x + 126}" y2="46" stroke="${C.ink}" stroke-width="1" stroke-dasharray="2 3" opacity=".45"/>
        ${subject}
        <text x="${tk.x + 12}" y="103" font-family="'DM Mono', monospace" font-size="6.2" font-weight="500" fill="${C.muted}" letter-spacing=".09em">ISEC · ${l === "pt" ? "ÉPOCA" : "EXAMS"}</text>
      </g>`;
    }).join("");
    return `<svg viewBox="0 0 452 122" aria-hidden="true" focusable="false">${body}</svg>`;
  };

  const sceneSite = (l) => {
    const titleA = l === "pt" ? "Café da" : "Corner";
    const titleB = l === "pt" ? "Esquina" : "Café";
    const url = l === "pt" ? "cafe-da-esquina.pt" : "corner-cafe.pt";
    return `
    <svg viewBox="0 0 300 122" aria-hidden="true" focusable="false">
      <rect x="13" y="11" width="280" height="106" rx="10" fill="#000" opacity=".18"/>
      <rect x="8" y="6" width="280" height="106" rx="10" fill="${C.sheet}" stroke="${C.ink}" stroke-width="2"/>
      <path d="M8 26 H288" fill="none" stroke="${C.ink}" stroke-width="1.6"/>
      <circle cx="22" cy="16" r="2.6" fill="${C.coral}"/><circle cx="31" cy="16" r="2.6" fill="${C.butter}"/><circle cx="40" cy="16" r="2.6" fill="${C.lime}" stroke="${C.ink}" stroke-width=".7"/>
      <rect x="56" y="10.5" width="130" height="11" rx="5.5" fill="none" stroke="${C.ink}" stroke-width="1" opacity=".35"/>
      <text x="64" y="18.6" font-family="'DM Mono', monospace" font-size="6.5" fill="${C.muted}">${url}</text>
      <text x="22" y="55" font-family="'Instrument Serif', Georgia, serif" font-size="27" fill="${C.ink}">${titleA}</text>
      <text x="22" y="79" font-family="'Instrument Serif', Georgia, serif" font-style="italic" font-size="27" fill="${C.ink}">${titleB}</text>
      <rect x="22" y="89" width="60" height="15" rx="7.5" fill="${C.coral}"/>
      <text x="52" y="99.4" text-anchor="middle" font-family="'DM Mono', monospace" font-size="6.2" font-weight="500" fill="${C.ink}" letter-spacing=".06em">${l === "pt" ? "VER MENU" : "SEE MENU"}</text>
      <rect x="172" y="38" width="100" height="64" rx="6" fill="${C.cobalt}"/>
      <circle cx="240" cy="58" r="16" fill="${C.butter}" stroke="${C.ink}" stroke-width="1.8"/>
      <path d="M172 86 C192 72 204 80 220 86 C236 92 252 96 272 82 V102 H172 Z" fill="${C.lime}" stroke="${C.ink}" stroke-width="1.8" stroke-linejoin="round"/>
      <rect x="180" y="44" width="38" height="11" rx="5.5" fill="${C.paper}"/>
      <text x="199" y="51.7" text-anchor="middle" font-family="'DM Mono', monospace" font-size="5.4" font-weight="500" fill="${C.ink}" letter-spacing=".04em">${l === "pt" ? "ABERTO" : "OPEN"}</text>
      <path d="M136 93 l0 18 l5 -5 l4 8 l4 -2 l-4 -8 l7 0 z" fill="${C.ink}" stroke="${C.sheet}" stroke-width="1.2" stroke-linejoin="round"/>
    </svg>`;
  };

  const sceneAuto = (l) => {
    const label1 = l === "pt" ? "MARCAÇÃO" : "BOOKING";
    const label2 = l === "pt" ? "LEMBRETE" : "REMINDER";
    const label3 = l === "pt" ? "FEITO" : "DONE";
    return `
    <svg viewBox="0 0 300 122" aria-hidden="true" focusable="false">
      <text x="8" y="15" font-family="'DM Mono', monospace" font-size="7.2" font-weight="500" fill="var(--ink)" letter-spacing=".1em" opacity=".8">${l === "pt" ? "FLUXO AUTOMÁTICO · 24/7" : "AUTOMATIC FLOW · 24/7"}</text>
      <path d="M82 57 H99 M198 57 H214" fill="none" stroke="var(--ink)" stroke-width="2" stroke-dasharray="3 4"/>
      <path d="M98 52 l6 5 l-6 5 M213 52 l6 5 l-6 5" fill="none" stroke="var(--ink)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="6" y="27" width="76" height="62" rx="8" fill="var(--ink)"/>
      <rect x="18" y="39" width="52" height="37" rx="4" fill="var(--bg)"/>
      <path d="M18 48 H70" stroke="var(--ink)" stroke-width="2"/>
      <path d="M28 36 V42 M60 36 V42" stroke="var(--bg)" stroke-width="2.6" stroke-linecap="round"/>
      <text x="44" y="67" text-anchor="middle" font-family="'DM Mono', monospace" font-size="11.5" font-weight="500" fill="var(--ink)">10:00</text>
      <text x="44" y="84.5" text-anchor="middle" font-family="'DM Mono', monospace" font-size="6.1" font-weight="500" fill="var(--bg)" letter-spacing=".08em">${label1}</text>
      <rect x="104" y="27" width="94" height="62" rx="8" fill="var(--bg)" stroke="var(--ink)" stroke-width="2"/>
      <path d="M118 40 H178 A7 7 0 0 1 185 47 V51 A7 7 0 0 1 178 58 H142 L132 66 V58 H118 A7 7 0 0 1 111 51 V47 A7 7 0 0 1 118 40 Z" fill="var(--ink)"/>
      <path d="M122 47 H170 M122 52 H154" stroke="var(--bg)" stroke-width="2.2" stroke-linecap="round"/>
      <text x="151" y="84.5" text-anchor="middle" font-family="'DM Mono', monospace" font-size="6.1" font-weight="500" fill="var(--ink)" letter-spacing=".08em">${label2}</text>
      <rect x="220" y="27" width="74" height="62" rx="8" fill="var(--ink)"/>
      <circle cx="257" cy="52" r="14" fill="${C.lime}"/>
      <path d="M250.5 52 l4.5 4.5 l9 -9.5" fill="none" stroke="${C.ink}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="257" y="84.5" text-anchor="middle" font-family="'DM Mono', monospace" font-size="6.1" font-weight="500" fill="var(--bg)" letter-spacing=".08em">${label3}</text>
      <text x="292" y="111" text-anchor="end" font-family="'DM Mono', monospace" font-size="7" font-weight="500" fill="var(--ink)" letter-spacing=".08em">${l === "pt" ? "6H POUPADAS / SEMANA" : "6H SAVED / WEEK"}</text>
    </svg>`;
  };

  const sceneIngles = (l) => `
    <svg viewBox="0 0 300 122" aria-hidden="true" focusable="false">
      <g transform="rotate(-2 80 40)">
        <rect x="14" y="14" width="118" height="32" rx="16" fill="var(--ink)"/>
        <text x="73" y="34.5" text-anchor="middle" font-family="'Manrope', Arial, sans-serif" font-weight="700" font-size="11" fill="var(--bg)">Are you ready?</text>
      </g>
      <g transform="rotate(1.6 170 72)">
        <rect x="78" y="56" width="132" height="38" rx="19" fill="${C.coral}" stroke="${C.ink}" stroke-width="2"/>
        <text x="144" y="80.5" text-anchor="middle" font-family="'Instrument Serif', Georgia, serif" font-size="22" fill="${C.ink}">Yes, I can.</text>
      </g>
      <g fill="var(--ink)">
        <rect x="236" y="74" width="4" height="12" rx="2"/><rect x="244" y="64" width="4" height="26" rx="2"/><rect x="252" y="57" width="4" height="38" rx="2"/><rect x="260" y="68" width="4" height="20" rx="2"/><rect x="268" y="74" width="4" height="12" rx="2"/>
      </g>
      <text x="254" y="103" text-anchor="middle" font-family="'DM Mono', monospace" font-size="6.6" fill="var(--muted)" letter-spacing=".1em">SPEAK OUT</text>
      <text x="14" y="113" font-family="'DM Mono', monospace" font-size="7.2" font-weight="500" fill="var(--muted)" letter-spacing=".08em">${l === "pt" ? "INGLÊS · TODA A SEMANA" : "ENGLISH · EVERY WEEK"}</text>
    </svg>`;

  const sceneFrances = (l) => `
    <svg viewBox="0 0 300 122" aria-hidden="true" focusable="false">
      <rect x="10" y="10" width="7" height="102" rx="3.5" fill="${C.cobalt}"/>
      <rect x="19" y="10" width="7" height="102" rx="3.5" fill="${C.paper}"/>
      <rect x="28" y="10" width="7" height="102" rx="3.5" fill="${C.coral}"/>
      <circle cx="271" cy="30" r="11" fill="${C.butter}" stroke="${C.ink}" stroke-width="1.8"/>
      <g fill="none" stroke="${C.ink}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M238 14 L226 94 M250 14 L262 94"/>
        <path d="M232 44 H248 M229 60 H251 M224 80 H256"/>
        <path d="M232 96 Q244 84 256 96 M220 98 H268 M244 6 V14"/>
      </g>
      <g transform="rotate(-2 140 62)">
        <rect x="54" y="40" width="164" height="34" rx="17" fill="var(--ink)"/>
        <path d="M82 74 L74 88 L98 74 Z" fill="var(--ink)"/>
        <text x="136" y="61.5" text-anchor="middle" font-family="'Instrument Serif', Georgia, serif" font-style="italic" font-size="17" fill="var(--bg)">Un café, s'il vous plaît.</text>
      </g>
      <text x="52" y="27" font-family="'DM Mono', monospace" font-size="7.2" font-weight="500" fill="var(--ink)" letter-spacing=".1em">OBJECTIF : PARLER</text>
      <text x="52" y="113" font-family="'DM Mono', monospace" font-size="7.2" font-weight="500" fill="var(--muted)" letter-spacing=".07em">${l === "pt" ? "FRANCÊS · AO PEQUENO-ALMOÇO" : "FRENCH · AT BREAKFAST"}</text>
    </svg>`;

  const sceneMusica = (l) => `
    <svg viewBox="0 0 300 122" aria-hidden="true" focusable="false">
      <text x="10" y="19" font-family="'DM Mono', monospace" font-size="9" font-weight="500" fill="${C.lime}" letter-spacing=".08em">Am · F · C · G</text>
      <path d="M10 112 C28 112 32 102 48 104 C64 106 64 114 82 111 C100 108 102 100 122 103 C142 106 148 112 168 108" fill="none" stroke="${C.lime}" stroke-width="1.8" stroke-linecap="round"/>
      <g transform="rotate(-12 150 64)">
        <rect x="200" y="51" width="30" height="26" rx="5" fill="${C.paper}"/>
        <circle cx="207" cy="44" r="3.3" fill="${C.coral}"/><circle cx="217" cy="44" r="3.3" fill="${C.coral}"/>
        <circle cx="207" cy="84" r="3.3" fill="${C.coral}"/><circle cx="217" cy="84" r="3.3" fill="${C.coral}"/>
        <rect x="72" y="57.5" width="134" height="13" rx="3" fill="${C.butter}"/>
        <circle cx="66" cy="64" r="25" fill="${C.paper}"/>
        <circle cx="105" cy="64" r="36" fill="${C.paper}"/>
        <circle cx="107" cy="64" r="17" fill="none" stroke="${C.coral}" stroke-width="2.4"/>
        <circle cx="107" cy="64" r="13" fill="${C.ink}"/>
        <rect x="54" y="55.5" width="9" height="17" rx="2" fill="${C.ink}"/>
        <g fill="none" stroke="${C.ink}" stroke-width="1.3" opacity=".7">
          <line x1="140" y1="58.5" x2="140" y2="69.5"/><line x1="156" y1="58.5" x2="156" y2="69.5"/><line x1="170" y1="58.5" x2="170" y2="69.5"/><line x1="183" y1="58.5" x2="183" y2="69.5"/><line x1="194" y1="58.5" x2="194" y2="69.5"/>
        </g>
        <g fill="none" stroke="${C.ink}" stroke-width=".9" opacity=".55">
          <line x1="60" y1="61" x2="204" y2="61"/><line x1="60" y1="63.5" x2="204" y2="63.5"/><line x1="60" y1="66" x2="204" y2="66"/><line x1="60" y1="68.5" x2="204" y2="68.5"/>
        </g>
      </g>
      <text x="290" y="114" text-anchor="end" font-family="'DM Mono', monospace" font-size="6.8" font-weight="500" fill="${C.paper}" letter-spacing=".08em" opacity=".8">${l === "pt" ? "DOMINGO · 22H30" : "SUNDAY · 10.30 PM"}</text>
    </svg>`;

  const sceneMadeira = (l) => `
    <svg viewBox="0 0 300 122" aria-hidden="true" focusable="false">
      <defs><clipPath id="madeira-clip"><rect x="0" y="0" width="300" height="122" rx="12"/></clipPath></defs>
      <g clip-path="url(#madeira-clip)">
        <rect width="300" height="122" fill="${C.sky}"/>
        <circle cx="240" cy="34" r="22" fill="${C.butter}" stroke="${C.ink}" stroke-width="2"/>
        <path d="M28 32 h42 a7 7 0 0 0 0 -14 a10 10 0 0 0 -19 -3 a8 8 0 0 0 -23 5 a6 6 0 0 0 0 12 z" fill="${C.paper}" opacity=".92"/>
        <path d="M0 86 L42 52 L82 78 L118 44 L162 82 L196 62 L232 84 L270 56 L300 80 V122 H0 Z" fill="${C.cobalt}"/>
        <path d="M0 100 L48 82 L96 92 L150 74 L210 94 L260 82 L300 94 V122 H0 Z" fill="${C.violet}"/>
        <path d="M0 108 L54 96 L120 106 L176 94 L228 106 L300 98 V122 H0 Z" fill="${C.ink}"/>
        <path d="M10 114 C60 104 96 112 140 104 C188 96 220 110 290 104" fill="none" stroke="${C.paper}" stroke-width="2" stroke-dasharray="4 5" stroke-linecap="round"/>
        <path d="M22 58 C66 26 122 26 166 40" fill="none" stroke="${C.ink}" stroke-width="1.6" stroke-dasharray="3 4" stroke-linecap="round"/>
        <g transform="translate(164 38) rotate(14)">
          <path d="M0 0 L24 5.5 L0 11 L5.5 5.5 Z" fill="${C.coral}" stroke="${C.ink}" stroke-width="1.4" stroke-linejoin="round"/>
        </g>
        <rect x="10" y="10" width="118" height="21" rx="10.5" fill="${C.paper}"/>
        <text x="69" y="24" text-anchor="middle" font-family="'DM Mono', monospace" font-size="7.4" font-weight="500" fill="${C.ink}" letter-spacing=".07em">${l === "pt" ? "MAR · LIS → FNC" : "MAR · LIS → FNC"}</text>
      </g>
    </svg>`;

  const sceneMesa = () => `
    <svg viewBox="0 0 300 122" aria-hidden="true" focusable="false">
      <rect x="8" y="10" width="284" height="102" rx="44" fill="var(--ink)"/>
      <g>
        <circle cx="62" cy="52" r="21" fill="${C.paper}"/><circle cx="62" cy="52" r="14" fill="none" stroke="${C.ink}" stroke-width="1.3" opacity=".45"/><circle cx="62" cy="52" r="7" fill="${C.coral}"/>
        <circle cx="112" cy="82" r="20" fill="${C.paper}"/><circle cx="112" cy="82" r="13" fill="none" stroke="${C.ink}" stroke-width="1.3" opacity=".45"/><circle cx="112" cy="82" r="6.5" fill="${C.lime}" stroke="${C.ink}" stroke-width="1"/>
        <circle cx="188" cy="46" r="20" fill="${C.paper}"/><circle cx="188" cy="46" r="13" fill="none" stroke="${C.ink}" stroke-width="1.3" opacity=".45"/><circle cx="188" cy="46" r="6.5" fill="${C.butter}" stroke="${C.ink}" stroke-width="1"/>
        <circle cx="234" cy="78" r="21" fill="${C.paper}"/><circle cx="234" cy="78" r="14" fill="none" stroke="${C.ink}" stroke-width="1.3" opacity=".45"/><circle cx="234" cy="78" r="7" fill="${C.violet}" stroke="${C.ink}" stroke-width="1"/>
      </g>
      <g fill="none" stroke="${C.paper}" stroke-width="1.9" stroke-linecap="round">
        <path d="M30 78 V94 M35 78 V94 M88 34 V48 M160 82 V96 M260 44 V58"/>
      </g>
      <g fill="none" stroke="${C.paper}" stroke-width="1.8">
        <circle cx="146" cy="62" r="8" fill="${C.sky}"/>
        <circle cx="82" cy="86" r="7" fill="${C.coral}"/>
        <circle cx="208" cy="98" r="7" fill="${C.butter}"/>
      </g>
      <rect x="140" y="34" width="18" height="24" rx="3" fill="${C.paper}" stroke="${C.ink}" stroke-width="1.5"/>
      <path d="M149 34 C141 27 148 22 149 19 C154 24 157 28 149 34 Z" fill="${C.coral}"/>
      <g transform="rotate(-8 274 98)">
        <rect x="264" y="84" width="19" height="32" rx="5" fill="${C.lime}" stroke="${C.ink}" stroke-width="1.8"/>
        <line x1="259" y1="84" x2="289" y2="118" stroke="${C.coral}" stroke-width="3.4" stroke-linecap="round"/>
      </g>
    </svg>`;

  /* ------------------------------------------------------------------------
     As doze peças
     ------------------------------------------------------------------------ */
  const PIECES = [
    {
      id: "sd", cat: "study", theme: "paper", size: "m", tilt: -1.6, scene: sceneSd,
      art: { x: 1.4, y: 1.2 },
      title: { pt: "Sistemas Digitais, <em>às 9h.</em>", en: "Digital Systems, <em>at 9 a.m.</em>" },
      text: {
        pt: "A folha vira. O portão lógico faz sentido. Saio da sala antes do relógio.",
        en: "The page turns. Logic gates finally click. I leave the room before the clock does."
      },
      caption: "Mais livros, menos scroll, mais conhecimento."
    },
    {
      id: "treino", cat: "body", theme: "lime", size: "m", tilt: 1.4, scene: sceneTreino,
      art: { x: 24.6, y: 2.9 },
      title: { pt: "Treino em casa, <em>às 8h.</em>", en: "Home workout, <em>at 8 a.m.</em>" },
      text: {
        pt: "Flexões, prancha e foco na barriga. Sem saltos, sem desculpas. O corpo acorda primeiro.",
        en: "Push-ups, planks and a focus on the core. No jumping, no excuses. The body wakes up first."
      },
      caption: "Corpo forte, mente disciplinada, treino em casa."
    },
    {
      id: "ganhos", cat: "money", theme: "butter", size: "m", tilt: 1.8, scene: sceneGanhos,
      art: { x: 48.6, y: 1.4 },
      title: { pt: "500 € por mês, <em>a sério.</em>", en: "€500 a month, <em>for real.</em>" },
      text: {
        pt: "Trabalho remoto, sites pequenos, automações. O extrato deixa de ser uma surpresa.",
        en: "Remote work, small websites, automations. Bank statements stop being a surprise."
      },
      caption: "500 €/mês: talento, IA e liberdade remota."
    },
    {
      id: "ia", cat: "money", theme: "ink", size: "m", tilt: -1.3, scene: sceneIa,
      art: { x: 74.8, y: 3.4 },
      title: { pt: "IA avaliada <em>com olho clínico.</em>", en: "AI evaluated <em>with a clinical eye.</em>" },
      text: {
        pt: "Comparo respostas de modelos, escrevo instruções e encontro o erro que ninguém viu.",
        en: "I compare model answers, write instructions and find the mistake everyone else missed."
      }
    },
    {
      id: "exames", cat: "study", theme: "cobalt", size: "wide", tilt: 1.0, scene: sceneExames,
      art: { x: 1.4, y: 34.2 },
      title: { pt: "A época fecha-se <em>em janeiro.</em>", en: "Exam season ends <em>in January.</em>" },
      text: {
        pt: "Interfaces e Periféricos a 7. Análise Matemática 1 a 18. Álgebra Linear a 20. Três exames, um só foco.",
        en: "Interfaces and Peripherals on the 7th. Mathematical Analysis 1 on the 18th. Linear Algebra on the 20th. Three exams, one focus."
      },
      caption: "Janeiro aprovado. 2027 começa com tudo dominado."
    },
    {
      id: "site", cat: "money", theme: "violet", size: "s", tilt: -1.4, scene: sceneSite,
      art: { x: 34.6, y: 36.4 },
      title: { pt: "Um site novo <em>às 22h.</em>", en: "A new website <em>at 10 p.m.</em>" },
      text: {
        pt: "O café da esquina já aparece no Google. O negócio é dele; o orgulho é meu.",
        en: "The corner café now shows up on Google. The business is theirs; the pride is mine."
      },
      caption: "Programar o futuro, construir a minha independência."
    },
    {
      id: "auto", cat: "money", theme: "coral", size: "m", tilt: 1.6, scene: sceneAuto,
      art: { x: 55.4, y: 34.0 },
      title: { pt: "Automação que <em>poupa sábados.</em>", en: "Automation that <em>saves Saturdays.</em>" },
      text: {
        pt: "Marcações, lembretes e faturas a tratar sozinhos. O negócio local ganha tempo; eu também.",
        en: "Bookings, reminders and invoices handle themselves. The local business gains time; so do I."
      },
      caption: "2027: crescer, conquistar e viver sem limites."
    },
    {
      id: "ingles", cat: "vida", theme: "paper", size: "s", tilt: -2.0, scene: sceneIngles,
      art: { x: 79.0, y: 36.9 },
      title: { pt: "Yes, <em>I can.</em>", en: "Yes, <em>I can.</em>" },
      text: {
        pt: "Inglês todas as semanas, sem vergonha do sotaque. Conversas inteiras, não só frases.",
        en: "English every week, accent and all. Full conversations, not just set phrases."
      },
      caption: "Disciplina diária, resultados extraordinários."
    },
    {
      id: "frances", cat: "vida", theme: "sky", size: "s", tilt: 1.9, scene: sceneFrances,
      art: { x: 1.4, y: 67.0 },
      title: { pt: "Bonjour, <em>ça va ?</em>", en: "Bonjour, <em>ça va?</em>" },
      text: {
        pt: "Francês ao pequeno-almoço, com música e caderno. Um dia, uma conversa inteira em Paris.",
        en: "French at breakfast, with music and a notebook. One day, a whole conversation in Paris."
      }
    },
    {
      id: "musica", cat: "vida", theme: "ink", size: "m", tilt: -1.5, scene: sceneMusica,
      art: { x: 21.5, y: 68.6 },
      title: { pt: "A guitarra <em>fora do estojo.</em>", en: "The guitar <em>out of its case.</em>" },
      text: {
        pt: "Uma música nova ao domingo à noite. Não tem de ser perfeita; tem de ser tocada.",
        en: "A new song on Sunday nights. It doesn't have to be perfect; it has to be played."
      }
    },
    {
      id: "madeira", cat: "vida", theme: "paper", size: "l", tilt: 0.9, scene: sceneMadeira,
      art: { x: 45.4, y: 65.8 },
      title: { pt: "Madeira, <em>em março.</em>", en: "Madeira, <em>in March.</em>" },
      text: {
        pt: "Chão de basalto, névoa nas levadas e o Atlântico inteiro ao lado. Reservar. Ir. Respirar.",
        en: "Basalt ground, mist on the levadas and the whole Atlantic beside me. Book it. Go. Breathe."
      },
      caption: "Novos destinos, novas culturas, novas perspetivas."
    },
    {
      id: "mesa", cat: "vida", theme: "coral", size: "m", tilt: -1.3, scene: sceneMesa,
      art: { x: 74.0, y: 69.0 },
      title: { pt: "Mesa cheia, <em>telefone longe.</em>", en: "Full table, <em>phone far away.</em>" },
      text: {
        pt: "Jantar com a namorada e os amigos. Quatro pratos, muitas gargalhadas, zero ecrãs à mesa.",
        en: "Dinner with my girlfriend and friends. Four plates, plenty of laughter, zero screens at the table."
      }
    }
  ];

  /* ------------------------------------------------------------------------
     Referências do DOM e estado
     ------------------------------------------------------------------------ */
  const board = $("#board");
  const piecesHost = $("#pieces");
  const live = $("#board-live");
  const statusPill = $("#board-status");
  const statusText = $("#board-status-text");
  const saveText = $("#save-status-text");
  const shuffleBtn = $("#shuffle-btn");
  const resetBtn = $("#reset-btn");

  let state = "default";        // "default" | "saved"
  let savedPositions = null;
  let positions = {};           // id -> { x, y } (0..1 dentro da área útil)
  let defaults = {};            // id -> { x, y } para o layout atual
  let topZ = 20;
  let drag = null;
  let press = null;
  let scrollRaf = 0;
  let saveTimer = 0;
  let saveNoticeKey = "board.saved";
  let layoutInfo = { art: true, cols: 4 };
  const announceTimers = new WeakMap();

  /* ------------------------------------------------------------------------
     Construção e conteúdo das peças
     ------------------------------------------------------------------------ */
  const GRIP_SVG = `<svg width="14" height="10" viewBox="0 0 14 10" aria-hidden="true" focusable="false"><g fill="currentColor"><circle cx="2" cy="2" r="1.35"/><circle cx="7" cy="2" r="1.35"/><circle cx="12" cy="2" r="1.35"/><circle cx="2" cy="8" r="1.35"/><circle cx="7" cy="8" r="1.35"/><circle cx="12" cy="8" r="1.35"/></g></svg>`;

  function pieceInner(p, idx) {
    const num = String(idx + 1).padStart(2, "0");
    return `
      <span class="sr-only">${t("board.pieceOf").replace("{n}", String(idx + 1))}</span>
      <div class="piece__inner">
        <div class="piece__top">
          <span class="piece__tag"><span class="piece__no">${num}</span><span aria-hidden="true">/</span><span>${t("cats." + p.cat)}</span><i aria-hidden="true"></i></span>
          <span class="piece__grip" aria-hidden="true" title="${t("board.grip")}">${GRIP_SVG}</span>
        </div>
        <div class="piece__scene" aria-hidden="true">${p.scene(lang)}</div>
        <h3 class="piece__title">${p.title[lang]}</h3>
        <p class="piece__text">${p.text[lang]}</p>
        ${p.caption ? `<p class="piece__caption" lang="pt-PT"><span class="piece__caption-mark" aria-hidden="true">✳</span>${p.caption}</p>` : ""}
      </div>`;
  }

  function refreshPieceContent() {
    PIECES.forEach((p, idx) => {
      p.el.innerHTML = pieceInner(p, idx);
      p.el.setAttribute("aria-roledescription", t("board.roledesc"));
    });
  }

  function buildPieces() {
    piecesHost.innerHTML = "";
    PIECES.forEach((p, idx) => {
      const el = document.createElement("article");
      el.className = `piece piece--${p.size} theme-${p.theme}`;
      el.dataset.id = p.id;
      el.tabIndex = 0;
      el.setAttribute("role", "group");
      el.setAttribute("aria-describedby", "board-help");
      el.style.setProperty("--tilt", p.tilt + "deg");
      el.style.setProperty("--i", String(idx));
      el.style.setProperty("--cat", CAT_COLORS[p.cat]);
      el.style.zIndex = String(idx + 1);
      piecesHost.appendChild(el);
      p.el = el;
      bindPieceEvents(p.el, p);
    });
    topZ = PIECES.length;
  }

  function titleOf(p) {
    const tmp = document.createElement("span");
    tmp.innerHTML = p.title[lang];
    return tmp.textContent;
  }

  function announce(text) {
    if (!live) return;
    const prev = announceTimers.get(live);
    if (prev) clearTimeout(prev);
    live.textContent = "";
    announceTimers.set(live, setTimeout(() => { live.textContent = text; }, 45));
  }

  /* ------------------------------------------------------------------------
     Geometria e layouts
     ------------------------------------------------------------------------ */
  const boardPad = (W) => (W < 480 ? 12 : 18);
  const metrics = (p) => {
    const W = board.clientWidth;
    const H = board.clientHeight;
    const pad = boardPad(W);
    const pw = p.el.offsetWidth;
    const ph = p.el.offsetHeight;
    return { W, H, pad, pw, ph, spanX: Math.max(0, W - 2 * pad - pw), spanY: Math.max(0, H - 2 * pad - ph) };
  };

  function applyPiecePx(p, left, top, animate = false) {
    if (animate) {
      p.el.classList.add("is-gliding");
      clearTimeout(p._glideTimer);
      p._glideTimer = setTimeout(() => p.el.classList.remove("is-gliding"), 700);
    }
    p.el.style.left = left + "px";
    p.el.style.top = top + "px";
  }

  function applyPosition(p, frac, animate = false) {
    const m = metrics(p);
    const x = clamp(frac.x, 0, 1);
    const y = clamp(frac.y, 0, 1);
    applyPiecePx(p, m.pad + x * m.spanX, m.pad + y * m.spanY, animate);
  }

  function applyAll(animate = false) {
    PIECES.forEach((p) => {
      if (positions[p.id]) applyPosition(p, positions[p.id], animate);
    });
  }

  function currentPx(p) {
    return { left: parseFloat(p.el.style.left) || 0, top: parseFloat(p.el.style.top) || 0 };
  }

  function computeBaseLayout() {
    const W = board.clientWidth;
    const pad = boardPad(W);
    const art = W >= ART_MIN;

    if (art) {
      const H = ART_HEIGHT;
      board.style.height = H + "px";
      board.classList.add("is-art");
      PIECES.forEach((p) => { p.el.style.width = ""; });
      const defs = {};
      PIECES.forEach((p) => {
        const pw = p.el.offsetWidth;
        const ph = p.el.offsetHeight;
        const spanX = Math.max(0, W - 2 * pad - pw);
        const spanY = Math.max(0, H - 2 * pad - ph);
        const wantLeft = (p.art.x / 100) * W;
        const wantTop = (p.art.y / 100) * H;
        defs[p.id] = {
          x: spanX ? clamp((wantLeft - pad) / spanX, 0, 1) : 0,
          y: spanY ? clamp((wantTop - pad) / spanY, 0, 1) : 0
        };
      });
      defaults = defs;
      layoutInfo = { art: true, cols: 4 };
      return;
    }

    board.classList.remove("is-art");
    const cols = W >= 900 ? 3 : 2;
    const gapX = cols === 3 ? 16 : 10;
    const gapY = cols === 3 ? 18 : 16;
    const offsets = cols === 3 ? [0, 22, 8] : [0, 20];
    const innerW = W - 2 * pad;
    const colW = Math.floor((innerW - gapX * (cols - 1)) / cols);

    PIECES.forEach((p) => { p.el.style.width = colW + "px"; });

    const colH = offsets.slice();
    const pxPos = {};
    let maxBottom = 0;

    PIECES.forEach((p) => {
      let c = 0;
      for (let i = 1; i < cols; i++) {
        if (colH[i] < colH[c] - 0.5) c = i;
      }
      const ph = p.el.offsetHeight;
      const top = colH[c] + (colH[c] > offsets[c] ? gapY : 0);
      const left = pad + c * (colW + gapX);
      pxPos[p.id] = { left, top };
      colH[c] = top + ph;
      maxBottom = Math.max(maxBottom, colH[c]);
    });

    const H = Math.ceil(maxBottom + pad + 18);
    board.style.height = H + "px";

    const defs = {};
    PIECES.forEach((p) => {
      const ph = p.el.offsetHeight;
      const spanX = Math.max(0, innerW - colW);
      const spanY = Math.max(0, H - 2 * pad - ph);
      const pos = pxPos[p.id];
      defs[p.id] = {
        x: spanX ? clamp((pos.left - pad) / spanX, 0, 1) : 0,
        y: spanY ? clamp((pos.top - pad) / spanY, 0, 1) : 0
      };
    });
    defaults = defs;
    layoutInfo = { art: false, cols };
  }

  function useCurrentLayout() {
    if (state === "saved" && savedPositions) {
      PIECES.forEach((p) => {
        if (!savedPositions[p.id]) savedPositions[p.id] = clone(defaults[p.id]);
      });
      positions = clone(savedPositions);
    } else {
      positions = clone(defaults);
    }
  }

  function relayout() {
    computeBaseLayout();
    useCurrentLayout();
    applyAll(false);
    updateStatus();
  }

  /* ------------------------------------------------------------------------
     Estado, persistência e status
     ------------------------------------------------------------------------ */
  function readSaved() {
    const raw = readStore(POS_KEY);
    if (!raw) return null;
    try {
      const data = JSON.parse(raw);
      if (!data || typeof data !== "object" || !data.pos || typeof data.pos !== "object") return null;
      const out = {};
      let found = 0;
      PIECES.forEach((p) => {
        const v = data.pos[p.id];
        if (v && Number.isFinite(v.x) && Number.isFinite(v.y)) {
          out[p.id] = { x: clamp(v.x, 0, 1), y: clamp(v.y, 0, 1) };
          found += 1;
        }
      });
      return found ? out : null;
    } catch (err) {
      return null;
    }
  }

  function setSaveNotice(key) {
    saveNoticeKey = key;
    if (saveText) saveText.textContent = t(key);
  }

  function updateStatus() {
    if (!statusText || !statusPill) return;
    let off = 0;
    PIECES.forEach((p) => {
      const pos = positions[p.id];
      const def = defaults[p.id];
      if (!pos || !def) return;
      const m = metrics(p);
      const dx = (pos.x - def.x) * m.spanX;
      const dy = (pos.y - def.y) * m.spanY;
      if (Math.hypot(dx, dy) > 12) off += 1;
    });
    const key = off === 0 ? "board.countAll" : off === 1 ? "board.countOne" : "board.countSome";
    const n = off === 0 ? PIECES.length : off;
    statusText.textContent = t(key).replace("{n}", String(n));
    statusPill.classList.toggle("is-off", off > 0);
  }

  function commitPositions() {
    state = "saved";
    savedPositions = clone(positions);
    const ok = writeStore(POS_KEY, JSON.stringify({ v: 2, pos: positions }));
    if (ok) {
      setSaveNotice("board.savedNow");
      clearTimeout(saveTimer);
      saveTimer = setTimeout(() => setSaveNotice("board.saved"), 1700);
    } else {
      setSaveNotice("board.saveFail");
    }
    updateStatus();
  }

  function resetZ() {
    PIECES.forEach((p, idx) => { p.el.style.zIndex = String(idx + 1); });
    topZ = PIECES.length;
  }

  function raise(p) {
    topZ += 1;
    p.el.style.zIndex = String(topZ);
  }

  /* ------------------------------------------------------------------------
     Arrasto: rato / caneta (Pointer Events) e dedo (Touch Events)
     ------------------------------------------------------------------------ */
  function cancelLongPress() {
    if (press) {
      clearTimeout(press.timer);
      press = null;
    }
  }

  function startDrag(p, clientX, clientY, mode, pointerId) {
    if (drag) return;
    cancelLongPress();
    const px = currentPx(p);
    drag = {
      p, mode, pointerId,
      startX: clientX, startY: clientY,
      lastX: clientX, lastY: clientY,
      startScrollX: window.scrollX || 0,
      startScrollY: window.scrollY || 0,
      origLeft: px.left, origTop: px.top,
      moved: false
    };
    raise(p);
    p.el.classList.remove("is-gliding", "is-nudging");
    p.el.classList.add("is-dragging");
    startAutoScroll();
  }

  function updateDrag(clientX, clientY) {
    if (!drag) return;
    drag.lastX = clientX;
    drag.lastY = clientY;
    const dx = clientX - drag.startX + ((window.scrollX || 0) - drag.startScrollX);
    const dy = clientY - drag.startY + ((window.scrollY || 0) - drag.startScrollY);
    if (!drag.moved && Math.hypot(dx, dy) > 4) drag.moved = true;
    if (!drag.moved) return;

    const p = drag.p;
    const m = metrics(p);
    const left = clamp(drag.origLeft + dx, m.pad, Math.max(m.pad, m.W - m.pad - m.pw));
    const top = clamp(drag.origTop + dy, m.pad, Math.max(m.pad, m.H - m.pad - m.ph));
    applyPiecePx(p, left, top);
    positions[p.id] = {
      x: m.spanX ? clamp((left - m.pad) / m.spanX, 0, 1) : 0,
      y: m.spanY ? clamp((top - m.pad) / m.spanY, 0, 1) : 0
    };
  }

  function finishDrag() {
    if (!drag) return;
    const d = drag;
    drag = null;
    cancelAnimationFrame(scrollRaf);
    d.p.el.classList.remove("is-dragging");
    if (d.mode === "pointer" && d.pointerId !== null) {
      try { d.p.el.releasePointerCapture(d.pointerId); } catch (err) { /* já libertado */ }
    }
    if (d.moved) {
      commitPositions();
      announce(`${titleOf(d.p)} — ${t("board.livePlaced")}`);
    }
    cancelLongPress();
  }

  function startAutoScroll() {
    cancelAnimationFrame(scrollRaf);
    const step = () => {
      if (!drag) return;
      const edge = 72;
      const y = drag.lastY;
      let dy = 0;
      if (y < edge) dy = -Math.ceil((edge - y) / 5);
      else if (y > window.innerHeight - edge) dy = Math.ceil((y - (window.innerHeight - edge)) / 5);
      if (dy !== 0) {
        const before = window.scrollY || 0;
        window.scrollBy(0, clamp(dy, -22, 22));
        if ((window.scrollY || 0) !== before) updateDrag(drag.lastX, drag.lastY);
      }
      scrollRaf = requestAnimationFrame(step);
    };
    scrollRaf = requestAnimationFrame(step);
  }

  function findTouch(list, id) {
    for (let i = 0; i < list.length; i++) {
      if (list[i].identifier === id) return list[i];
    }
    return null;
  }

  function bindPieceEvents(el, p) {
    /* Rato e caneta */
    el.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "touch" || e.button !== 0) return;
      try { el.focus({ preventScroll: true }); } catch (err) { /* foco opcional */ }
      startDrag(p, e.clientX, e.clientY, "pointer", e.pointerId);
      try { el.setPointerCapture(e.pointerId); } catch (err) { /* captura opcional */ }
    });
    el.addEventListener("pointermove", (e) => {
      if (drag && drag.p === p && drag.mode === "pointer" && drag.pointerId === e.pointerId) {
        e.preventDefault();
        updateDrag(e.clientX, e.clientY);
      }
    });
    const endPointer = (e) => {
      if (drag && drag.p === p && drag.mode === "pointer" && drag.pointerId === e.pointerId) finishDrag();
    };
    el.addEventListener("pointerup", endPointer);
    el.addEventListener("pointercancel", endPointer);
    el.addEventListener("lostpointercapture", endPointer);
    el.addEventListener("dragstart", (e) => e.preventDefault());

    /* Dedo: pega imediata no ícone; toque longo em qualquer ponto da peça */
    el.addEventListener("touchstart", (e) => {
      if (e.touches.length !== 1 || drag) { cancelLongPress(); return; }
      const touch = e.touches[0];
      const onGrip = e.target && e.target.closest ? e.target.closest(".piece__grip") : null;
      if (onGrip) {
        /* O ícone tem touch-action:none; o arrasto começa de imediato. */
        startDrag(p, touch.clientX, touch.clientY, "touch", touch.identifier);
        return;
      }
      cancelLongPress();
      press = {
        p, touchId: touch.identifier, startX: touch.clientX, startY: touch.clientY,
        timer: setTimeout(() => {
          if (!press) return;
          const held = press;
          press = null;
          if (!drag) {
            startDrag(held.p, held.startX, held.startY, "touch", held.touchId);
            if (typeof navigator.vibrate === "function") {
              try { navigator.vibrate(8); } catch (err) { /* vibração opcional */ }
            }
          }
        }, 320)
      };
    }, { passive: true });

    el.addEventListener("touchmove", (e) => {
      if (drag && drag.p === p && drag.mode === "touch") {
        if (e.cancelable) e.preventDefault();
        const touch = findTouch(e.touches, drag.pointerId) || e.touches[0];
        if (touch) updateDrag(touch.clientX, touch.clientY);
        return;
      }
      if (press && press.p === p) {
        const touch = findTouch(e.touches, press.touchId);
        if (touch && Math.hypot(touch.clientX - press.startX, touch.clientY - press.startY) > 8) cancelLongPress();
      }
    }, { passive: false });

    el.addEventListener("touchend", (e) => {
      if (drag && drag.p === p && drag.mode === "touch") finishDrag();
      if (press && press.p === p) cancelLongPress();
    });
    el.addEventListener("touchcancel", () => {
      if (drag && drag.p === p && drag.mode === "touch") finishDrag();
      if (press && press.p === p) cancelLongPress();
    });

    /* Teclado */
    el.addEventListener("keydown", (e) => {
      const dirs = {
        ArrowLeft: [-1, 0, "board.dirLeft"],
        ArrowRight: [1, 0, "board.dirRight"],
        ArrowUp: [0, -1, "board.dirUp"],
        ArrowDown: [0, 1, "board.dirDown"]
      };
      const dir = dirs[e.key];
      if (dir) {
        e.preventDefault();
        const cur = currentPx(p);
        const m = metrics(p);
        const stepPx = e.shiftKey ? Math.max(30, m.W * 0.055) : Math.max(10, m.W * 0.02);
        const left = clamp(cur.left + dir[0] * stepPx, m.pad, Math.max(m.pad, m.W - m.pad - m.pw));
        const top = clamp(cur.top + dir[1] * stepPx, m.pad, Math.max(m.pad, m.H - m.pad - m.ph));
        positions[p.id] = {
          x: m.spanX ? clamp((left - m.pad) / m.spanX, 0, 1) : 0,
          y: m.spanY ? clamp((top - m.pad) / m.spanY, 0, 1) : 0
        };
        raise(p);
        p.el.classList.add("is-nudging");
        clearTimeout(p._nudgeTimer);
        p._nudgeTimer = setTimeout(() => p.el.classList.remove("is-nudging"), 230);
        applyPiecePx(p, left, top);
        commitPositions();
        announce(`${titleOf(p)} — ${t(dir[2])}. ${t("board.savedNow")}`);
        return;
      }
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        raise(p);
        announce(`${titleOf(p)} — ${t("board.liveFront")}`);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Baralhar e repor
     ------------------------------------------------------------------------ */
  function shufflePieces() {
    if (drag) finishDrag();
    computeBaseLayout();
    if (state === "default" || !savedPositions) positions = clone(defaults);
    else positions = clone(savedPositions);
    PIECES.forEach((p) => { if (!positions[p.id]) positions[p.id] = clone(defaults[p.id]); });

    const W = board.clientWidth;
    const H = board.clientHeight;
    const pad = boardPad(W);
    const innerW = W - 2 * pad;
    const innerH = H - 2 * pad;
    const cols = layoutInfo.art ? 4 : layoutInfo.cols;
    const rows = Math.ceil(PIECES.length / cols);
    const cellW = innerW / cols;
    const cellH = innerH / rows;

    const slots = Array.from({ length: cols * rows }, (_, i) => i);
    for (let i = slots.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [slots[i], slots[j]] = [slots[j], slots[i]];
    }

    const next = {};
    PIECES.forEach((p, idx) => {
      const slot = slots[idx];
      const col = slot % cols;
      const row = Math.floor(slot / cols);
      const pw = p.el.offsetWidth;
      const ph = p.el.offsetHeight;
      const jitterX = (Math.random() - 0.5) * cellW * 0.22;
      const jitterY = (Math.random() - 0.5) * cellH * 0.16;
      const maxLeft = Math.max(pad, W - pad - pw);
      const maxTop = Math.max(pad, H - pad - ph);
      const left = clamp(pad + col * cellW + (cellW - pw) / 2 + jitterX, pad, maxLeft);
      const top = clamp(pad + row * cellH + (cellH - ph) / 2 + jitterY, pad, maxTop);
      const spanX = Math.max(0, W - 2 * pad - pw);
      const spanY = Math.max(0, H - 2 * pad - ph);
      next[p.id] = {
        x: spanX ? clamp((left - pad) / spanX, 0, 1) : 0,
        y: spanY ? clamp((top - pad) / spanY, 0, 1) : 0
      };
    });

    positions = next;
    resetZ();
    PIECES.forEach((p) => { if (Math.random() > 0.55) raise(p); });
    applyAll(true);
    commitPositions();
    setSaveNotice("board.savedNow");
    announce(t("board.liveShuffled"));
  }

  function resetBoard() {
    if (drag) finishDrag();
    removeStore(POS_KEY);
    state = "default";
    savedPositions = null;
    computeBaseLayout();
    positions = clone(defaults);
    resetZ();
    applyAll(true);
    setSaveNotice("board.savedNow");
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => setSaveNotice("board.saved"), 1700);
    updateStatus();
    announce(t("board.liveReset"));
  }

  /* ------------------------------------------------------------------------
     Língua
     ------------------------------------------------------------------------ */
  function setLanguage(next, initial = false) {
    lang = next === "en" ? "en" : "pt";
    if (!initial) writeStore(LANG_KEY, lang);
    root.lang = lang === "pt" ? "pt-PT" : "en-GB";
    document.title = t("meta.title");
    const metaDesc = $('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", t("meta.desc"));

    $$("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (DICT[key]) el.textContent = t(key);
    });
    $$("[data-i18n-html]").forEach((el) => {
      const key = el.dataset.i18nHtml;
      if (DICT[key]) el.innerHTML = t(key);
    });
    $$("[data-i18n-attr]").forEach((el) => {
      (el.dataset.i18nAttr || "").split(";").forEach((pair) => {
        const bits = pair.split(":");
        if (bits.length === 2) {
          const attr = bits[0].trim();
          const key = bits[1].trim();
          if (attr && DICT[key]) el.setAttribute(attr, t(key));
        }
      });
    });
    $$(".lang__btn").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
    });

    refreshPieceContent();
    setSaveNotice(saveNoticeKey);

    if (!initial) {
      if (drag) finishDrag();
      if (live) live.textContent = "";
      computeBaseLayout();
      useCurrentLayout();
      applyAll(false);
      updateStatus();
    }
  }

  function hydratePieces() {
    refreshPieceContent();
  }

  /* ------------------------------------------------------------------------
     Arranque
     ------------------------------------------------------------------------ */
  async function init() {
    if (!board || !piecesHost) return;

    const storedLang = readStore(LANG_KEY);
    const initialLang = storedLang === "en" ? "en" : "pt";

    buildPieces();
    setLanguage(initialLang, true);
    hydratePieces();

    savedPositions = readSaved();
    state = savedPositions ? "saved" : "default";

    $$(".lang__btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = btn.dataset.lang;
        if (next !== lang) setLanguage(next, false);
      });
    });
    if (shuffleBtn) shuffleBtn.addEventListener("click", shufflePieces);
    if (resetBtn) resetBtn.addEventListener("click", resetBoard);

    const waitFonts = async () => {
      if (!document.fonts || !document.fonts.ready) return;
      await Promise.race([
        document.fonts.ready.catch(() => null),
        new Promise((resolve) => setTimeout(resolve, 1400))
      ]);
    };

    await waitFonts();
    relayout();
    requestAnimationFrame(() => board.classList.add("is-ready"));
    setSaveNotice("board.saved");

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!drag) {
          computeBaseLayout();
          useCurrentLayout();
          applyAll(false);
          updateStatus();
        }
      }).catch(() => null);
    }

    let resizeRaf = 0;
    window.addEventListener("resize", () => {
      if (drag) finishDrag();
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        computeBaseLayout();
        useCurrentLayout();
        applyAll(false);
        updateStatus();
      });
    });

    window.addEventListener("blur", () => {
      if (drag) finishDrag();
      cancelLongPress();
    });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden && drag) finishDrag();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
