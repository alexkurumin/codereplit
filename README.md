<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>alexkurumin :: projetos</title>
<style>
  :root{
    --c1:#176950; /* verde petróleo */
    --c2:#175c69; /* ciano profundo */
    --c3:#1d3863; /* azul marinho */
    --c4:#1d1769; /* índigo */
    --mint:#4fe3b0;
    --mint-dim:#4fe3b055;
    --ink:#cfe7e0;
    --ink-dim:#8fa6ae;
    --line:#2a3a52;
  }

  *{box-sizing:border-box;}
  html,body{margin:0;padding:0;}

  body{
    min-height:100vh;
    background:
      radial-gradient(1200px 700px at 15% -10%, var(--c2)33, transparent 60%),
      radial-gradient(1000px 800px at 100% 0%, var(--c4)55, transparent 55%),
      linear-gradient(160deg, #0b1220 0%, var(--c4) 38%, var(--c3) 62%, var(--c2) 84%, var(--c1) 100%);
    background-attachment:fixed;
    font-family:'JetBrains Mono','Fira Code',ui-monospace,Menlo,Consolas,monospace;
    color:var(--ink);
    padding:32px 16px 80px;
  }

  @font-face{
    font-family:'Space Grotesk Fallback';
    src:local('Arial');
  }

  .wrap{
    max-width:920px;
    margin:0 auto;
  }

  .terminal{
    background:rgba(6,12,22,0.72);
    border:1px solid var(--line);
    border-radius:14px;
    box-shadow:0 30px 80px -30px rgba(0,0,0,0.7), 0 0 0 1px rgba(79,227,176,0.04);
    overflow:hidden;
    backdrop-filter:blur(6px);
  }

  .titlebar{
    display:flex;
    align-items:center;
    gap:10px;
    padding:12px 16px;
    background:linear-gradient(90deg, var(--c4), var(--c3) 60%, var(--c2));
    border-bottom:1px solid var(--line);
  }
  .dot{width:11px;height:11px;border-radius:50%;}
  .dot.r{background:#ff5f57;}
  .dot.y{background:#febc2e;}
  .dot.g{background:#28c840;}
  .titlebar span.path{
    margin-left:auto;
    font-size:12px;
    color:var(--ink-dim);
    letter-spacing:.5px;
  }

  .screen{
    padding:26px clamp(16px,4vw,40px) 40px;
  }

  .hero h1{
    font-size:clamp(22px,4vw,32px);
    margin:0 0 4px;
    color:#eafff6;
    letter-spacing:-0.02em;
  }
  .hero .subtitle{
    color:var(--mint);
    font-size:14px;
    margin:0 0 18px;
  }
  .hero .subtitle::before{content:"# ";color:var(--ink-dim);}

  .prompt-line{
    display:flex;
    align-items:center;
    gap:10px;
    color:var(--ink-dim);
    font-size:13px;
    margin-bottom:22px;
  }
  .prompt-line b{color:var(--mint);font-weight:600;}

  .searchbox{
    display:flex;
    align-items:center;
    gap:10px;
    border:1px solid var(--line);
    background:rgba(255,255,255,0.03);
    border-radius:8px;
    padding:10px 14px;
    margin-bottom:28px;
    transition:border-color .2s, box-shadow .2s;
  }
  .searchbox:focus-within{
    border-color:var(--mint);
    box-shadow:0 0 0 3px var(--mint-dim);
  }
  .searchbox .caret{color:var(--mint);}
  .searchbox input{
    flex:1;
    background:transparent;
    border:none;
    outline:none;
    color:var(--ink);
    font:inherit;
    font-size:14px;
  }
  .searchbox input::placeholder{color:var(--ink-dim);}
  .searchbox .count{
    font-size:12px;
    color:var(--ink-dim);
    white-space:nowrap;
  }

  .dir{
    margin-bottom:30px;
  }
  .dir-head{
    display:flex;
    align-items:baseline;
    gap:8px;
    padding:6px 0;
    border-bottom:1px dashed var(--line);
    margin-bottom:10px;
  }
  .dir-head .icon{color:var(--mint);}
  .dir-head .name{
    color:#eafff6;
    font-weight:700;
    font-size:15px;
  }
  .dir-head .meta{
    margin-left:auto;
    color:var(--ink-dim);
    font-size:12px;
  }

  ul.files{
    list-style:none;
    margin:0;
    padding:0;
    display:grid;
    grid-template-columns:repeat(auto-fill,minmax(280px,1fr));
    gap:8px;
  }

  li.file a{
    display:flex;
    align-items:center;
    gap:10px;
    text-decoration:none;
    color:var(--ink);
    padding:10px 12px;
    border:1px solid transparent;
    border-radius:8px;
    background:rgba(255,255,255,0.02);
    transition:transform .12s ease, border-color .12s ease, background .12s ease, color .12s ease;
    font-size:13.5px;
    white-space:nowrap;
    overflow:hidden;
  }
  li.file a .glyph{
    color:var(--mint);
    flex-shrink:0;
  }
  li.file a .fname{
    overflow:hidden;
    text-overflow:ellipsis;
  }
  li.file a::after{
    content:"↗";
    margin-left:auto;
    color:var(--ink-dim);
    flex-shrink:0;
    transition:color .12s ease, transform .12s ease;
  }
  li.file a:hover, li.file a:focus-visible{
    border-color:var(--mint);
    background:linear-gradient(90deg, rgba(79,227,176,0.10), rgba(79,227,176,0.02));
    color:#eafff6;
    transform:translateX(2px);
  }
  li.file a:hover::after, li.file a:focus-visible::after{
    color:var(--mint);
    transform:translateX(2px);
  }
  li.file.hidden{display:none;}

  .empty-msg{
    display:none;
    color:var(--ink-dim);
    font-size:13px;
    padding:20px 0;
  }
  .empty-msg::before{content:"$ ";color:var(--mint);}

  footer{
    text-align:center;
    color:var(--ink-dim);
    font-size:11.5px;
    margin-top:26px;
  }
  footer .blink{
    display:inline-block;
    width:8px;height:14px;
    background:var(--mint);
    margin-left:4px;
    vertical-align:middle;
    animation:blink 1s step-end infinite;
  }
  @keyframes blink{50%{opacity:0;}}

  @media (prefers-reduced-motion: reduce){
    footer .blink{animation:none;}
  }
</style>
</head>
<body>

<div class="wrap">
  <div class="terminal">
    <div class="titlebar">
      <span class="dot r"></span>
      <span class="dot y"></span>
      <span class="dot g"></span>
      <span class="path">alexkurumin — zsh — 100×32</span>
    </div>

    <div class="screen">
      <div class="hero">
        <h1>Meus Projetos GitHub</h1>
        <p class="subtitle">Índice de páginas publicadas via GitHub Pages</p>
      </div>

      <div class="prompt-line"><b>alexkurumin@github</b>:~$ ls -la ./projetos --recursive</div>

      <div class="searchbox">
        <span class="caret">$</span>
        <input id="search" type="text" placeholder="filtrar projetos... (ex: pascoa, cli, dashboard)" autocomplete="off">
        <span class="count" id="count"></span>
      </div>

      <div id="results"></div>
      <div class="empty-msg" id="emptyMsg">nenhum resultado encontrado para o filtro informado.</div>

      <footer>alexkurumin.github.io <span class="blink"></span></footer>
    </div>
  </div>
</div>

<script>
  const data = [
  {
    "dir": "repocristao/",
    "base": "https://alexkurumin.github.io/repocristao/",
    "files": [
      "153_anos_pipr_levando.html",
      "Acao-De-Gracas.html",
      "adoracaoreformada.html",
      "alarme-defesa-civil.html",
      "alarme-defesa-civil-v2-extremo.html",
      "animacao_amizade_reformada_instagram.html",
      "batismo_de_jesus.html",
      "boletim-pipr.html",
      "carrossel_automatico_como_deus.html",
      "carrossel_sermao_do_monte.html",
      "cfw.html",
      "clicommands.html",
      "comemorar_pascoa.html",
      "descanso_vs_adoracao.html",
      "doutrina_da_elei%C3%A7%C3%A3o.html",
      "imperativos.html",
      "index.html",
      "Inglaterra_secxvi.html",
      "isaias44_1-28.html",
      "justica_juizo_equidade.html",
      "justicajuizoequidade.html",
      "justificacao_santificacao_LouisBerkhof.html",
      "leitura_biblica/leitura.html",
      "lembrancas.html",
      "mapa_mental.html",
      "mapamental2timoteo.html",
      "pai-cristao-reformado.html",
      "pascoa_reformada.html",
      "PODCAST_PRAISE%26TRAIN.html",
      "principal.html",
      "quizcli.html",
      "rev_don_wildmon.html",
      "rhemaLogos.html",
      "romanos/romanos-6.html",
      "romanos8.html",
      "romanos/romanos_6.html",
      "sermao_do_monte/sermao-do-monte-site/",
      "Sermao_Do_Monte.html",
      "sermao_do_monte/",
      "soberania_de_deus.html",
      "solideogloriaapp/",
      "stories-treino-hibrido-3.html",
      "tentacao.html",
      "verdades_sobre_espirito_santo.html"
    ]
  },
  {
    "dir": "codereplit/",
    "base": "https://alexkurumin.github.io/codereplit/",
    "files": [
      "advinha.html",
      "airforcehacker.html",
      "aniversario_luiz.html",
      "Aracaju%20lazer/",
      "assessoria_esportiva/",
      "biblia-app/",
      "bloco_notas_criptografado_vault.html",
      "calculadora_financeira_high_tech.html",
      "calculadora_ip_sub_rede.html",
      "code_for_code-s_sake.html",
      "countdown/",
      "cpor93anos.html",
      "cronometro_treinos_high_tech.html",
      "curriculo.html",
      "dashboard_sistema_high_tech.html",
      "finan%C3%A7as.html",
      "gerador-paleta-cores.html",
      "gerador_de_senhas_high.html",
      "gerenciador_tarefas_minimalista_high.html",
      "khalifa_aminu.html",
      "lei.html",
      "linux-day.html",
      "linux35.html",
      "news_runner.html",
      "notas_rapidas_high_tech.html",
      "o_poderoso_mightor.html",
      "Politica-Como-Vida-Publica.html",
      "pomodoro.html",
      "python-seo-minimalista.html",
      "qr-studio.html",
      "receitas%20_ana.html",
      "runner-news.html",
      "Aracaju%20lazer/running.html",
      "search_tec_only_1.html",
      "siteMR/",
      "swapping_the_code_identidade_visual.html",
      "swappingTheCode.html",
      "tirinha_bolha.html",
      "tramoninstu.html",
      "tramoninstu_1.html",
      "treino_fofo.html",
      "vo%C2%B2max.html",
      "walaguamineral.html",
      "webalbum/",
      "your_news_centered_on_the_news.html"
    ]
  }
];

  function labelFor(file){
    // nome do arquivo (sem .html) ou nome da pasta, decodificado
    let path = file.endsWith("/") ? file.slice(0, -1) : file.replace(/\.html?$/i, "");
    let name = path.split("/").pop();
    try { name = decodeURIComponent(name); } catch(e) {}
    return name;
  }

  function isDir(file){
    return file.endsWith("/");
  }

  const resultsEl = document.getElementById("results");
  const countEl = document.getElementById("count");
  const emptyMsg = document.getElementById("emptyMsg");
  let totalCount = 0;

  data.forEach((group, gi) => {
    totalCount += group.files.length;

    const dirWrap = document.createElement("div");
    dirWrap.className = "dir";
    dirWrap.dataset.dirIndex = gi;

    const head = document.createElement("div");
    head.className = "dir-head";
    head.innerHTML = `<span class="icon">▸</span><span class="name">${group.dir}</span><span class="meta">${group.files.length} arquivos</span>`;
    dirWrap.appendChild(head);

    const ul = document.createElement("ul");
    ul.className = "files";

    group.files.forEach(file => {
      const li = document.createElement("li");
      li.className = "file";
      const label = labelFor(file);
      li.dataset.label = label.toLowerCase();

      const a = document.createElement("a");
      a.href = group.base + file;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.innerHTML = `<span class="glyph">${isDir(file) ? "📁" : "▤"}</span><span class="fname">${label}</span>`;

      li.appendChild(a);
      ul.appendChild(li);
    });

    dirWrap.appendChild(ul);
    resultsEl.appendChild(dirWrap);
  });

  function updateCount(visible){
    countEl.textContent = visible + " / " + totalCount;
  }
  updateCount(totalCount);

  document.getElementById("search").addEventListener("input", (e) => {
    const term = e.target.value.trim().toLowerCase();
    let visible = 0;

    document.querySelectorAll(".dir").forEach(dirWrap => {
      let dirVisible = 0;
      dirWrap.querySelectorAll("li.file").forEach(li => {
        const match = li.dataset.label.includes(term);
        li.classList.toggle("hidden", !match);
        if(match){ visible++; dirVisible++; }
      });
      dirWrap.style.display = dirVisible === 0 ? "none" : "";
    });

    updateCount(visible);
    emptyMsg.style.display = visible === 0 ? "block" : "none";
  });
</script>
</body>
</html>
