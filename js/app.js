/* ============================================================
   app.js — comportamento do Sistema de Ensino ADS
   Estado salvo no localStorage. Sem framework: DOM na mão,
   do jeito que dá pra estudar cada linha nas férias.
   ============================================================ */
"use strict";

/* ---------- 1) Estado ---------- */
const CHAVE = "ads-sistema-v1";
const estadoPadrao = () => ({
  tema: "dark", ritmo: 2,
  feitas: {},        // { aulaId: true }
  revisarFlag: {},   // { aulaId: true } "preciso revisar"
  notas: {},         // { aulaId: "texto" }
  revisoes: [],      // [{ aulaId, vence:"2026-12-24", passo:0 }]
  estudo: {},        // { "2026-12-23": minutos }
  desafios: {},      // { desafioId: { tentativa, avaliacao } }
  simulados: [],     // [{ id, nota, total, quando, erradas:[] }]
  projetos: {},      // { projetoId: { tarefaIdx: true } }
  candidaturas: [],  // [{ id, empresa, vaga, link, etapa, proximo, data }]
  kit: null,         // textos editáveis da carreira
});
let estado = estadoPadrao();
try { estado = Object.assign(estadoPadrao(), JSON.parse(localStorage.getItem(CHAVE) || "{}")); } catch (e) {}
if (!estado.kit) estado.kit = Object.assign({}, DADOS.kitPadrao);
const salvar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(estado)); } catch (e) {} };

/* ---------- 2) Utilidades ---------- */
const $ = (sel, raiz) => (raiz || document).querySelector(sel);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const hojeISO = (d = new Date()) => d.toISOString().slice(0, 10);
const maisDias = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return hojeISO(d); };
let toastTimer;
function toast(msg) {
  const el = $("#toast"); el.textContent = msg; el.classList.add("mostra");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove("mostra"), 2400);
}
/* Índice rápido: aulaId -> { aula, materia } */
const INDICE = {};
for (const m of DADOS.materias)
  for (const u of m.unidades)
    for (const a of u.aulas) INDICE[a.id] = { aula: a, materia: m };
const TODAS_AULAS = Object.keys(INDICE);
const aulasDaMateria = (m) => m.unidades.flatMap((u) => u.aulas);
const feitasNaMateria = (m) => aulasDaMateria(m).filter((a) => estado.feitas[a.id]).length;
const totalFeitas = () => TODAS_AULAS.filter((id) => estado.feitas[id]).length;
const pct = (feitas, total) => (total ? Math.round((feitas / total) * 100) : 0);
function proximaAula() {
  for (const m of DADOS.materias) { if (m.extra) continue;
    for (const a of aulasDaMateria(m)) if (!estado.feitas[a.id]) return { aula: a, materia: m }; }
  return null;
}
function revisoesVencidas() {
  const hoje = hojeISO();
  const daFila = estado.revisoes.filter((r) => r.vence <= hoje).map((r) => r.aulaId);
  const marcadas = Object.keys(estado.revisarFlag).filter((id) => estado.revisarFlag[id]);
  return [...new Set([...marcadas, ...daFila])].filter((id) => INDICE[id]);
}
function agendarRevisoes(aulaId) {
  estado.revisoes = estado.revisoes.filter((r) => r.aulaId !== aulaId);
  [1, 7, 30].forEach((d, i) => estado.revisoes.push({ aulaId, vence: maisDias(d), passo: i }));
}
function sequenciaDias() {
  let seq = 0; const d = new Date();
  if (!estado.estudo[hojeISO(d)]) d.setDate(d.getDate() - 1);
  while (estado.estudo[hojeISO(d)] > 0) { seq++; d.setDate(d.getDate() - 1); }
  return seq;
}

/* ---------- 3) Splash, tema e relógio ---------- */
function rodarSplash(forcar) {
  const splash = $("#splash"), fill = $("#splash-fill"), pctEl = $("#splash-pct");
  const reduzido = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!forcar && sessionStorage.getItem("ads-splash-vista")) { splash.remove(); return; }
  splash.style.display = "grid"; splash.classList.remove("saiu");
  let inicio = null, raf;
  const sair = () => {
    cancelAnimationFrame(raf);
    sessionStorage.setItem("ads-splash-vista", "1");
    splash.classList.add("saiu");
    setTimeout(() => { splash.style.display = "none"; }, 380);
  };
  splash.onclick = sair;
  $("#splash-skip").onclick = (e) => { e.stopPropagation(); sair(); };
  if (reduzido) { fill.style.width = "100%"; pctEl.textContent = "100%"; setTimeout(sair, 250); return; }
  const passo = (t) => {
    if (!inicio) inicio = t;
    const p = Math.min(100, Math.round(((t - inicio) / 1400) * 100));
    fill.style.width = p + "%"; pctEl.textContent = p + "%";
    if (p < 100) raf = requestAnimationFrame(passo); else setTimeout(sair, 120);
  };
  raf = requestAnimationFrame(passo);
}
function aplicarTema() { document.documentElement.dataset.theme = estado.tema; }
$("#btn-tema").onclick = () => {
  estado.tema = estado.tema === "dark" ? "light" : "dark"; salvar(); aplicarTema();
  toast(estado.tema === "dark" ? "Tema escuro" : "Tema claro");
};
$("#btn-rever-splash").onclick = () => rodarSplash(true);
$("#btn-home").onclick = () => ir("hoje");
function tickRelogio() {
  const d = new Date();
  $("#relogio").textContent = d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
}
setInterval(tickRelogio, 1000); tickRelogio(); aplicarTema();

/* ---------- 4) Navegação ---------- */
const TELAS = [
  ["hoje", "Hoje", "⌂"], ["materias", "Matérias", "{ }"], ["grade", "Grade", "▦"],
  ["pratica", "Prática", "⌘"], ["simulados", "Simulados", "✓"],
  ["projetos", "Projetos", "⬣"], ["carreira", "Carreira", "⬟"], ["extra", "Extra", "✦"],
];
let telaAtual = "hoje", parametro = null;
function montarNav() {
  $("#nav").innerHTML = TELAS.map(([id, rotulo, icone]) =>
    `<button type="button" data-tela="${id}" class="${telaAtual === id ? "ativo" : ""}" aria-label="${rotulo}">
       <span class="nav-icone">${icone}</span>${rotulo}</button>`).join("");
  document.querySelectorAll("#nav button").forEach((b) => (b.onclick = () => ir(b.dataset.tela)));
}
function ir(tela, param) {
  telaAtual = tela; parametro = param ?? null;
  montarNav(); renderizar();
  window.scrollTo({ top: 0, behavior: "instant" });
}
function renderizar() {
  const app = $("#app");
  const telas = { hoje: telaHoje, materias: telaMaterias, materia: telaMateria, aula: telaAula,
    grade: telaGrade, pratica: telaPratica, desafio: telaDesafio, simulados: telaSimulados,
    simulado: telaSimulado, projetos: telaProjetos, carreira: telaCarreira, extra: telaExtra };
  app.innerHTML = `<div class="view">${(telas[telaAtual] || telaHoje)()}</div>`;
  ligarEventos();
}

/* ---------- 5) Tela Hoje ---------- */
let cron = { rodando: false, segundos: 0, timer: null };
const fmtCron = (s) => [s / 3600, (s % 3600) / 60, s % 60].map((n) => String(Math.floor(n)).padStart(2, "0")).join(":");
function telaHoje() {
  const feitas = totalFeitas(), total = TODAS_AULAS.length;
  const prox = proximaAula(), fila = revisoesVencidas();
  const minutosHoje = estado.estudo[hojeISO()] || 0;
  return `
  <section class="hero">
    <div class="hero-codigo">const futuro = estudar(hoje);<br>// 32 matérias · 267 aulas<br>// UX + IA + ADS</div>
    <p class="eyebrow">// sistema de ensino</p>
    <h1>Bora compilar<br>teu <span class="destaque">futuro</span>, Matheus.</h1>
    <p class="sub">Júnior forte e empregável em 2027 — sem promessa mágica, com constância e código todo dia.</p>
    <div class="stats">
      <div class="stat"><b>${pct(feitas, total)}%</b><span>${feitas} de ${total} aulas</span></div>
      <div class="stat"><b>${sequenciaDias()}d</b><span>sequência de estudo</span></div>
      <div class="stat"><b>${fila.length}</b><span>revisões esperando</span></div>
      <div class="stat"><b>${minutosHoje}min</b><span>estudados hoje</span></div>
    </div>
    <div class="barra" style="margin-top:16px"><div style="width:${pct(feitas, total)}%"></div></div>
  </section>

  <section class="secao card">
    <div class="missao">
      <div class="missao-icone">{ }</div>
      <div style="flex:1;min-width:0">
        <p class="eyebrow">missão de hoje</p>
        ${prox ? `<h2 style="margin-top:6px">${esc(prox.aula.titulo)}</h2>
        <p class="sub">${esc(prox.materia.nome)} · ritmo de ${estado.ritmo}h por dia</p>
        <div class="linha-btns"><button class="btn" data-abrir-aula="${prox.aula.id}">Começar aula →</button></div>`
        : `<h2 style="margin-top:6px">Trilha completa. 🎉</h2><p class="sub">Agora é revisar, praticar e candidatar.</p>`}
      </div>
    </div>
    <label class="rotulo">Teu ritmo diário</label>
    <div class="ritmo" role="group" aria-label="Ritmo de estudo">
      ${[1, 2, 3].map((h) => `<button type="button" data-ritmo="${h}" class="${estado.ritmo === h ? "ativo" : ""}">${h}h${h === 3 ? "+" : ""}/dia</button>`).join("")}
    </div>
  </section>

  <section class="secao card">
    <p class="eyebrow">cronômetro de estudo</p>
    <p class="cronometro" id="cronometro" style="margin-top:10px">${fmtCron(cron.segundos)}</p>
    <p class="sub">Liga, estuda, e ao pausar os minutos entram no teu dia.</p>
    <div class="linha-btns">
      <button class="btn teal" id="btn-cron">${cron.rodando ? "Pausar e salvar" : "▶ Começar a estudar"}</button>
    </div>
  </section>

  <section class="secao">
    <div class="secao-cab"><h2>Fila de revisão</h2><span class="chip ${fila.length ? "destaque" : "teal"}">${fila.length} pendente${fila.length === 1 ? "" : "s"}</span></div>
    ${fila.length ? fila.slice(0, 8).map((id) => linhaAula(INDICE[id].aula, INDICE[id].materia)).join("")
      : `<div class="card vazio"><div class="vazio-icone">✓</div><p>Nada vencido. Revisão automática em 1, 7 e 30 dias depois de riscar cada aula.</p></div>`}
  </section>`;
}
function linhaAula(aula, materia) {
  const feita = !!estado.feitas[aula.id];
  return `<button type="button" class="aula-linha ${feita ? "feita" : ""}" data-abrir-aula="${aula.id}">
    <span class="check">✓</span>
    <span class="aula-titulo">${esc(aula.titulo)}${materia ? `<br><small style="color:var(--faint);font-weight:600">${esc(materia.nome)}</small>` : ""}</span>
    ${aula.completa ? '<span class="chip teal">completa</span>' : '<span class="chip">roteiro</span>'}
    ${estado.revisarFlag[aula.id] ? '<span class="chip destaque">revisar</span>' : ""}
  </button>`;
}

/* ---------- 6) Matérias, matéria e aula ---------- */
let buscaMaterias = "", filtroMaterias = "todas";
function telaMaterias() {
  const termo = buscaMaterias.trim().toLowerCase();
  const lista = DADOS.materias.filter((m) => {
    if (filtroMaterias === "trilha" && m.extra) return false;
    if (filtroMaterias === "optativas" && !m.extra) return false;
    if (filtroMaterias === "andamento" && !(feitasNaMateria(m) > 0 && feitasNaMateria(m) < aulasDaMateria(m).length)) return false;
    if (!termo) return true;
    return m.nome.toLowerCase().includes(termo) ||
      aulasDaMateria(m).some((a) => a.titulo.toLowerCase().includes(termo));
  });
  return `
  <p class="eyebrow">// trilha principal + optativas</p>
  <h1 style="margin-top:8px">Matérias</h1>
  <p class="sub">32 matérias, 267 aulas riscáveis. Um progresso só — vale aqui e na grade da faculdade.</p>
  <div style="margin-top:18px"><input class="campo" id="busca-materias" type="search"
    placeholder="Buscar matéria ou aula…" value="${esc(buscaMaterias)}" aria-label="Buscar matéria ou aula"></div>
  <div class="filtros" role="group" aria-label="Filtrar matérias">
    ${[["todas", "Todas"], ["trilha", "Trilha principal"], ["optativas", "Optativas"], ["andamento", "Em andamento"]]
      .map(([id, r]) => `<button type="button" data-filtro="${id}" class="${filtroMaterias === id ? "ativo" : ""}">${r}</button>`).join("")}
  </div>
  ${lista.length ? `<div class="grade-cards">${lista.map((m) => {
      const total = aulasDaMateria(m).length, feitas = feitasNaMateria(m);
      return `<button type="button" class="card" data-abrir-materia="${m.id}">
        <div class="materia-cab">
          <div class="materia-icone" style="--cor:${m.cor}">${esc(m.icone)}</div>
          <div style="min-width:0"><h3>${esc(m.nome)}</h3><p>${esc(m.descricao)}</p></div>
        </div>
        <div class="materia-meta"><span class="chip ${m.extra ? "" : "destaque"}">${m.extra ? "optativa" : "trilha"}</span>
          <span class="chip">${feitas}/${total} aulas</span>
          <span class="barra"><div style="width:${pct(feitas, total)}%"></div></span>
          <b class="mono" style="color:var(--accent)">${pct(feitas, total)}%</b></div>
      </button>`; }).join("")}</div>`
    : `<div class="card vazio"><div class="vazio-icone">{ }</div><p>Nada com esse termo. Tenta “react”, “banco” ou “carreira”.</p></div>`}`;
}
function telaMateria() {
  const m = DADOS.materias.find((x) => x.id === parametro) || DADOS.materias[0];
  const total = aulasDaMateria(m).length, feitas = feitasNaMateria(m);
  return `
  <button class="voltar" data-ir="materias">← Matérias</button>
  <div class="materia-cab" style="margin-top:6px">
    <div class="materia-icone" style="--cor:${m.cor};width:64px;height:64px;font-size:20px">${esc(m.icone)}</div>
    <div style="min-width:0"><h1 style="font-size:clamp(24px,6vw,34px)">${esc(m.nome)}</h1>
    <p class="sub">${esc(m.descricao)}</p></div>
  </div>
  <div class="materia-meta"><span class="chip destaque">${feitas} de ${total} aulas</span>
    <span class="barra"><div style="width:${pct(feitas, total)}%"></div></span>
    <b class="mono" style="color:var(--accent)">${pct(feitas, total)}%</b></div>
  ${m.unidades.map((u) => `<section class="unidade"><h3>${esc(u.titulo)}</h3>
    ${u.aulas.map((a) => linhaAula(a)).join("")}</section>`).join("")}`;
}
function telaAula() {
  const item = INDICE[parametro] || INDICE[TODAS_AULAS[0]];
  const { aula, materia } = item, feita = !!estado.feitas[aula.id];
  return `
  <button class="voltar" data-abrir-materia="${materia.id}">← ${esc(materia.nome)}</button>
  <p class="eyebrow" style="margin-top:8px">${aula.completa ? "aula completa" : "roteiro guiado"} · ${esc(materia.nome)}</p>
  <h1 style="margin-top:8px">${esc(aula.titulo)}</h1>
  <section class="card secao">
    <h3>Conceito</h3><p class="texto">${esc(aula.conceito)}</p>
    <div class="codigo">${esc(aula.codigo)}</div>
    <h3 style="margin-top:20px">Teu exercício</h3><p class="texto">${esc(aula.exercicio)}</p>
    <details class="recolhivel"><summary>Dica (só se travar)</summary><div class="dentro">${esc(aula.dica)}</div></details>
    <details class="recolhivel"><summary>Resposta comentada</summary><div class="dentro">${esc(aula.resposta)}</div></details>
    <h3 style="margin-top:20px">Pergunta rápida</h3><p class="texto">${esc(aula.pergunta)}</p>
  </section>
  <section class="card secao">
    <label class="rotulo" for="nota-aula" style="margin-top:0">Tua anotação (salva sozinha)</label>
    <textarea class="campo" id="nota-aula" placeholder="O que tu entendeu, onde travou, exemplo teu…">${esc(estado.notas[aula.id] || "")}</textarea>
    <div class="linha-btns">
      <button class="btn ${feita ? "sec" : ""}" id="btn-vista">${feita ? "✓ Vista — desmarcar" : "Marcar como vista"}</button>
      <button class="btn sec" id="btn-revisar">${estado.revisarFlag[aula.id] ? "Na fila de revisão ✓" : "Preciso revisar"}</button>
    </div>
    <p class="sub" style="font-size:13px">Ao marcar vista, revisão automática entra em 1, 7 e 30 dias.</p>
  </section>`;
}

/* ---------- 7) Grade da faculdade ---------- */
function telaGrade() {
  return `
  <p class="eyebrow">// equivalência universitária</p>
  <h1 style="margin-top:8px">Grade da faculdade</h1>
  <p class="sub">As 28 disciplinas que tu mandou, ligadas às matérias do sistema. Um progresso só, sem duplicar aula — cobertura de faculdade sem mensalidade.</p>
  ${DADOS.grade.map((g) => `<section class="semestre">
    <div class="secao-cab"><h2>${esc(g.semestre)}</h2><span class="chip">${g.disciplinas.length} disciplinas</span></div>
    ${g.disciplinas.map((d) => {
      const alvo = DADOS.materias.find((m) => m.id === d.alvo);
      const rotulo = alvo ? alvo.nome : d.alvo === "projeto-final" ? "Projeto Final Integrador" : "Conhecimento extra";
      const acao = alvo ? `data-abrir-materia="${alvo.id}"` : d.alvo === "projeto-final" ? 'data-ir="projetos"' : 'data-ir="extra"';
      const feitas = alvo ? feitasNaMateria(alvo) : 0, total = alvo ? aulasDaMateria(alvo).length : 0;
      return `<button type="button" class="disciplina" ${acao}>
        <span class="disc-nome">${esc(d.nome)}<br><small style="color:var(--faint);font-weight:600">→ ${esc(rotulo)}${alvo ? ` · ${feitas}/${total} aulas` : ""}</small></span>
        <span class="prioridade ${d.prioridade}">${d.prioridade === "formacao" ? "formação" : d.prioridade}</span>
      </button>`; }).join("")}
  </section>`).join("")}`;
}

/* ---------- 8) Prática ---------- */
function telaPratica() {
  const niveis = ["Iniciante", "Intermediário", "Avançado"];
  return `
  <p class="eyebrow">// 80% código</p>
  <h1 style="margin-top:8px">Prática</h1>
  <p class="sub">13 desafios com tentativa salva, dica, solução comentada e autoavaliação que alimenta tua revisão. Correção profunda do raciocínio: pede ao zezinho no chat.</p>
  ${niveis.map((n) => `<section class="secao">
    <div class="secao-cab"><h2>${n}</h2><span class="chip">${DADOS.desafios.filter((d) => d.nivel === n).length} desafios</span></div>
    <div class="grade-cards">${DADOS.desafios.filter((d) => d.nivel === n).map((d) => {
      const reg = estado.desafios[d.id];
      return `<button type="button" class="card" data-abrir-desafio="${d.id}">
        <div class="materia-cab"><div class="materia-icone" style="--cor:var(--teal)">⌘</div>
        <div style="min-width:0"><h3>${esc(d.titulo)}</h3><p>${esc(d.enunciado)}</p></div></div>
        <div class="materia-meta"><span class="chip ${reg?.avaliacao ? "teal" : ""}">${reg?.avaliacao ? "autoavaliado: " + esc(reg.avaliacao) : "não tentado"}</span></div>
      </button>`; }).join("")}</div></section>`).join("")}
  <section class="card secao"><h3>Mapa dos próximos níveis</h3>
    <p class="texto">Iniciante → lógica firme. Intermediário → dados e funções. Avançado → padrões de entrevista. Depois: desafios de React, API e banco conforme tu avança nas matérias.</p></section>`;
}
function telaDesafio() {
  const d = DADOS.desafios.find((x) => x.id === parametro) || DADOS.desafios[0];
  const reg = estado.desafios[d.id] || {};
  return `
  <button class="voltar" data-ir="pratica">← Prática</button>
  <p class="eyebrow" style="margin-top:8px">desafio · ${esc(d.nivel)}</p>
  <h1 style="margin-top:8px">${esc(d.titulo)}</h1>
  <section class="card secao"><h3>Enunciado</h3><p class="texto">${esc(d.enunciado)}</p>
    <label class="rotulo" for="tentativa">Tua tentativa (código ou raciocínio, salva sozinha)</label>
    <textarea class="campo mono" id="tentativa" style="min-height:150px" placeholder="// escreve aqui tua solução…">${esc(reg.tentativa || "")}</textarea>
    <details class="recolhivel"><summary>Dica</summary><div class="dentro">${esc(d.dica)}</div></details>
    <details class="recolhivel"><summary>Solução comentada</summary><div class="dentro mono">${esc(d.solucao)}</div></details>
    <label class="rotulo">Autoavaliação honesta</label>
    <div class="autoaval" role="group" aria-label="Autoavaliação">
      ${["acertei", "quase", "preciso revisar"].map((v) =>
        `<button type="button" data-avaliacao="${v}" class="${reg.avaliacao === v ? "ativo" : ""}">${v}</button>`).join("")}
    </div>
    <p class="sub" style="font-size:13px">“Preciso revisar” joga a matéria-base na tua fila de revisão.</p>
  </section>`;
}

/* ---------- 9) Simulados ---------- */
let respostasSimulado = {}, abertasSimulado = {}, resultadoSimulado = null;
function telaSimulados() {
  return `
  <p class="eyebrow">// prova de verdade</p>
  <h1 style="margin-top:8px">Simulados</h1>
  <p class="sub">Gabarito comentado, nota e histórico salvos. Errar aqui é barato; errar na entrevista, não.</p>
  <div class="grade-cards" style="margin-top:18px">${DADOS.simulados.map((s) => {
    const tentativas = estado.simulados.filter((x) => x.id === s.id);
    const melhor = tentativas.length ? Math.max(...tentativas.map((x) => x.nota)) : null;
    return `<button type="button" class="card" data-abrir-simulado="${s.id}">
      <div class="materia-cab"><div class="materia-icone" style="--cor:var(--accent)">✓</div>
      <div style="min-width:0"><h3>${esc(s.titulo)}</h3>
      <p>${s.questoes.length} questões + ${s.abertas.length} abertas</p></div></div>
      <div class="materia-meta"><span class="chip ${melhor !== null ? "teal" : ""}">${melhor !== null ? `melhor nota ${melhor}/${s.questoes.length + s.abertas.length}` : "não feito"}</span>
      <span class="chip">${tentativas.length} tentativa${tentativas.length === 1 ? "" : "s"}</span></div>
    </button>`; }).join("")}</div>
  ${estado.simulados.length ? `<section class="secao"><div class="secao-cab"><h2>Histórico</h2></div>
    ${[...estado.simulados].reverse().slice(0, 6).map((x) => {
      const s = DADOS.simulados.find((y) => y.id === x.id);
      return `<div class="aula-linha" style="cursor:default"><span class="check" style="background:var(--teal);color:#04231d;border-color:transparent">✓</span>
        <span class="aula-titulo">${esc(s ? s.titulo : x.id)}<br><small style="color:var(--faint)">${esc(x.quando)}</small></span>
        <b class="mono" style="color:var(--accent)">${x.nota}/${x.total}</b></div>`; }).join("")}</section>` : ""}`;
}
function telaSimulado() {
  const s = DADOS.simulados.find((x) => x.id === parametro) || DADOS.simulados[0];
  const r = resultadoSimulado && resultadoSimulado.id === s.id ? resultadoSimulado : null;
  return `
  <button class="voltar" data-ir="simulados">← Simulados</button>
  <p class="eyebrow" style="margin-top:8px">simulado</p>
  <h1 style="margin-top:8px">${esc(s.titulo)}</h1>
  ${r ? `<section class="card secao" style="text-align:center">
      <p class="eyebrow">tua nota</p><p class="nota-grande" style="margin-top:8px">${r.nota}<span style="color:var(--faint);font-size:.45em">/${r.total}</span></p>
      <p class="sub">${r.nota === r.total ? "Gabaritou. Agora sobe o nível na Prática." : "Nota salva. Revisa os comentários abaixo e refaz em alguns dias."}</p>
      ${r.erradas.length ? `<div class="linha-btns"><button class="btn sec" data-abrir-materia="${s.materia}">Revisar matéria-base</button></div>` : ""}
    </section>` : ""}
  ${s.questoes.map((q, i) => `<section class="card secao">
    <h3>${i + 1}. ${esc(q.pergunta)}</h3>
    ${q.opcoes.map((op, j) => {
      let classe = respostasSimulado[i] === j ? "sel" : "";
      if (r) classe = j === q.certa ? "certa" : respostasSimulado[i] === j ? "errada" : "";
      return `<button type="button" class="opcao ${classe}" data-opcao="${i}:${j}" ${r ? "disabled" : ""}>
        <b class="mono">${"ABCD"[j]}</b><span>${esc(op)}</span></button>`; }).join("")}
    ${r ? `<p class="texto" style="color:var(--teal)">💡 ${esc(q.comentario)}</p>` : ""}
  </section>`).join("")}
  ${s.abertas.map((q, i) => `<section class="card secao">
    <h3>Aberta ${i + 1}. ${esc(q.pergunta)}</h3>
    <textarea class="campo" data-aberta="${i}" placeholder="Responde com tuas palavras…" ${r ? "disabled" : ""}>${esc(abertasSimulado[i] || "")}</textarea>
    ${r ? `<details class="recolhivel" open><summary>Gabarito</summary><div class="dentro">${esc(q.gabarito)}</div></details>
      <div class="autoaval"><button type="button" data-aberta-ok="${i}" class="${r.abertasOk?.[i] ? "ativo" : ""}">Acertei essa</button></div>` : ""}
  </section>`).join("")}
  ${r ? `<div class="linha-btns"><button class="btn" id="btn-refazer">Refazer simulado</button></div>`
      : `<div class="linha-btns"><button class="btn" id="btn-corrigir">Corrigir e salvar nota</button></div>`}`;
}

/* ---------- 10) Projetos ---------- */
function telaProjetos() {
  return `
  <p class="eyebrow">// prova &gt; promessa</p>
  <h1 style="margin-top:8px">Projetos</h1>
  <p class="sub">Portfólio forte é pouco projeto, clicável e bem contado. Checklist salvo etapa por etapa.</p>
  ${DADOS.projetos.map((p) => {
    const feitos = p.tarefas.filter((_, i) => estado.projetos[p.id]?.[i]).length;
    const final = p.titulo.includes("Final");
    return `<section class="card secao" ${final ? 'style="border-color:color-mix(in srgb,var(--accent) 55%,var(--border))"' : ""}>
      <div class="secao-cab" style="margin-bottom:6px"><h2>${esc(p.titulo)}</h2>
      <span class="chip ${final ? "destaque" : "teal"}">${feitos}/${p.tarefas.length}</span></div>
      <div class="barra" style="margin-bottom:14px"><div style="width:${pct(feitos, p.tarefas.length)}%"></div></div>
      ${p.tarefas.map((t, i) => `<button type="button" class="aula-linha ${estado.projetos[p.id]?.[i] ? "feita" : ""}"
        data-projeto="${p.id}:${i}"><span class="check">✓</span><span class="aula-titulo">${esc(t)}</span></button>`).join("")}
    </section>`; }).join("")}`;
}

/* ---------- 11) Carreira: candidaturas, kit, inglês, contratos ---------- */
const ETAPAS = ["Aplicado", "Triagem", "Entrevista", "Teste técnico", "Proposta", "Encerrado"];
function telaCarreira() {
  const k = estado.kit;
  return `
  <p class="eyebrow">// mercado de trabalho</p>
  <h1 style="margin-top:8px">Carreira</h1>
  <p class="sub">Candidatura controlada, kit pronto e negociação sem aceitar no susto.</p>

  <section class="secao">
    <div class="secao-cab"><h2>Minhas candidaturas</h2><span class="chip destaque">${estado.candidaturas.length} no funil</span></div>
    <div class="etapas">${ETAPAS.map((etapa) => {
      const lista = estado.candidaturas.filter((c) => c.etapa === etapa);
      return `<div class="etapa-col"><h3>${etapa}<span class="chip">${lista.length}</span></h3>
        ${lista.length ? lista.map((c) => `<div class="candidatura">
          <b>${esc(c.empresa)}</b><p>${esc(c.vaga)}${c.proximo ? `<br>Próximo: ${esc(c.proximo)}` : ""}${c.data ? `<br>${esc(c.data)}` : ""}</p>
          ${c.link ? `<p><a href="${esc(c.link)}" target="_blank" rel="noopener" style="color:var(--teal);font-weight:700">Abrir vaga ↗</a></p>` : ""}
          <select data-etapa-candidatura="${c.id}" aria-label="Mover candidatura de etapa">
            ${ETAPAS.map((e) => `<option ${e === etapa ? "selected" : ""}>${e}</option>`).join("")}</select>
          <div class="linha-btns"><button class="btn perigo pequeno" data-excluir-candidatura="${c.id}">Excluir</button></div>
        </div>`).join("") : `<p class="sub" style="font-size:13px">Nada aqui ainda.</p>`}
      </div>`; }).join("")}</div>
    <form class="card secao" id="form-candidatura">
      <h3>Nova candidatura</h3>
      <div class="form-grid">
        <div><label class="rotulo" for="cand-empresa">Empresa *</label><input class="campo" id="cand-empresa" required placeholder="Ex.: Startup X"></div>
        <div><label class="rotulo" for="cand-vaga">Vaga *</label><input class="campo" id="cand-vaga" required placeholder="Dev Front-end Júnior"></div>
        <div><label class="rotulo" for="cand-link">Link da vaga</label><input class="campo" id="cand-link" type="url" placeholder="https://…"></div>
        <div><label class="rotulo" for="cand-proximo">Próximo passo</label><input class="campo" id="cand-proximo" placeholder="Ex.: retorno até sexta"></div>
      </div>
      <div class="linha-btns"><button class="btn" type="submit">Salvar candidatura</button></div>
    </form>
  </section>

  <section class="card secao">
    <div class="secao-cab"><h2>Kit editável</h2><span class="chip teal">salva sozinho</span></div>
    ${[["headline", "Headline do LinkedIn"], ["resumo", "Resumo profissional"], ["case", "Case de projeto"],
       ["linkedin", "LinkedIn — Sobre"], ["mensagem", "Mensagem para recrutador"]]
      .map(([campo, rotulo]) => `<label class="rotulo" for="kit-${campo}">${rotulo}</label>
        <textarea class="campo" id="kit-${campo}" data-kit="${campo}">${esc(k[campo] || "")}</textarea>`).join("")}
  </section>

  <section class="secao"><div class="secao-cab"><h2>Inglês de entrevista</h2></div>
    <div class="grade-cards">${DADOS.carreiraExtra.ingles.map(([t, x]) =>
      `<div class="card"><h3>${esc(t)}</h3><p class="texto">${esc(x)}</p></div>`).join("")}</div></section>

  <section class="secao"><div class="secao-cab"><h2>CLT x PJ x freela</h2></div>
    <div class="grade-cards">${DADOS.carreiraExtra.contratos.map(([t, x]) =>
      `<div class="card"><h3>${esc(t)}</h3><p class="texto">${esc(x)}</p></div>`).join("")}</div>
    <p class="sub" style="font-size:13px;margin-top:12px">⚠️ Noção geral para conversar, não aconselhamento fiscal. Número final, confirma com contador.</p></section>`;
}

/* ---------- 12) Extra: mini-lições e glossário ---------- */
let buscaGlossario = "";
function telaExtra() {
  const termo = buscaGlossario.trim().toLowerCase();
  const termos = DADOS.glossario.filter((g) => !termo ||
    g.termo.toLowerCase().includes(termo) || g.definicao.toLowerCase().includes(termo));
  return `
  <p class="eyebrow">// conhecimento nunca é demais</p>
  <h1 style="margin-top:8px">Conhecimento extra</h1>
  <p class="sub">Mini-lições de formação e glossário rápido para nunca travar num termo.</p>
  <div class="grade-cards" style="margin-top:18px">${DADOS.extra.map((e) =>
    `<div class="card"><h3>${esc(e.titulo)}</h3><p class="texto">${esc(e.texto)}</p></div>`).join("")}</div>
  <section class="secao">
    <div class="secao-cab"><h2>Glossário</h2><span class="chip">${termos.length} termos</span></div>
    <input class="campo" id="busca-glossario" type="search" placeholder="Buscar termo… ex.: API, deploy, hash"
      value="${esc(buscaGlossario)}" aria-label="Buscar no glossário">
    <div class="grade-cards" style="margin-top:14px">${termos.length ? termos.map((g) =>
      `<div class="card"><h3 class="mono" style="color:var(--teal)">${esc(g.termo)}</h3><p class="texto">${esc(g.definicao)}</p></div>`).join("")
      : `<div class="card vazio"><div class="vazio-icone">✦</div><p>Termo não achado. Anota e pergunta ao zezinho — entra na próxima versão.</p></div>`}</div>
  </section>`;
}

/* ---------- 13) Eventos (delegação: um ouvido só) ---------- */
function ligarEventos() {
  const app = $("#app");
  app.querySelectorAll("[data-ir]").forEach((b) => (b.onclick = () => ir(b.dataset.ir)));
  app.querySelectorAll("[data-abrir-materia]").forEach((b) => (b.onclick = () => ir("materia", b.dataset.abrirMateria)));
  app.querySelectorAll("[data-abrir-aula]").forEach((b) => (b.onclick = () => ir("aula", b.dataset.abrirAula)));
  app.querySelectorAll("[data-abrir-desafio]").forEach((b) => (b.onclick = () => ir("desafio", b.dataset.abrirDesafio)));
  app.querySelectorAll("[data-abrir-simulado]").forEach((b) => (b.onclick = () => {
    respostasSimulado = {}; abertasSimulado = {}; resultadoSimulado = null; ir("simulado", b.dataset.abrirSimulado); }));
  app.querySelectorAll("[data-ritmo]").forEach((b) => (b.onclick = () => {
    estado.ritmo = Number(b.dataset.ritmo); salvar(); renderizar(); toast(`Ritmo salvo: ${estado.ritmo}h por dia`); }));
  app.querySelectorAll("[data-filtro]").forEach((b) => (b.onclick = () => { filtroMaterias = b.dataset.filtro; renderizar(); }));

  const busca = $("#busca-materias");
  if (busca) busca.oninput = () => { buscaMaterias = busca.value; const pos = busca.selectionStart;
    renderizar(); const novo = $("#busca-materias"); novo.focus(); novo.setSelectionRange(pos, pos); };
  const buscaG = $("#busca-glossario");
  if (buscaG) buscaG.oninput = () => { buscaGlossario = buscaG.value; const pos = buscaG.selectionStart;
    renderizar(); const novo = $("#busca-glossario"); novo.focus(); novo.setSelectionRange(pos, pos); };

  const btnCron = $("#btn-cron");
  if (btnCron) btnCron.onclick = () => {
    if (cron.rodando) {
      clearInterval(cron.timer); cron.rodando = false;
      const minutos = Math.max(1, Math.round(cron.segundos / 60));
      if (cron.segundos >= 20) { estado.estudo[hojeISO()] = (estado.estudo[hojeISO()] || 0) + minutos; salvar();
        toast(`+${minutos} min de estudo hoje. Boa, mano!`); }
      cron.segundos = 0; renderizar();
    } else {
      cron.rodando = true;
      cron.timer = setInterval(() => { cron.segundos++;
        const el = $("#cronometro"); if (el) el.textContent = fmtCron(cron.segundos); }, 1000);
      renderizar();
    }
  };

  const nota = $("#nota-aula");
  if (nota) nota.oninput = () => { estado.notas[parametro] = nota.value; salvar(); };
  const btnVista = $("#btn-vista");
  if (btnVista) btnVista.onclick = () => {
    if (estado.feitas[parametro]) { delete estado.feitas[parametro]; toast("Aula desmarcada"); }
    else { estado.feitas[parametro] = true; agendarRevisoes(parametro);
      delete estado.revisarFlag[parametro]; toast("Vista! Revisão em 1, 7 e 30 dias ✓"); }
    salvar(); renderizar();
  };
  const btnRevisar = $("#btn-revisar");
  if (btnRevisar) btnRevisar.onclick = () => {
    estado.revisarFlag[parametro] = !estado.revisarFlag[parametro];
    if (!estado.revisarFlag[parametro]) delete estado.revisarFlag[parametro];
    salvar(); renderizar(); toast(estado.revisarFlag[parametro] ? "Na fila de revisão" : "Fora da fila");
  };

  const tentativa = $("#tentativa");
  if (tentativa) tentativa.oninput = () => {
    estado.desafios[parametro] = Object.assign({}, estado.desafios[parametro], { tentativa: tentativa.value }); salvar(); };
  app.querySelectorAll("[data-avaliacao]").forEach((b) => (b.onclick = () => {
    estado.desafios[parametro] = Object.assign({}, estado.desafios[parametro], { avaliacao: b.dataset.avaliacao });
    if (b.dataset.avaliacao === "preciso revisar") estado.revisarFlag["logica-js-01"] = true;
    salvar(); renderizar(); toast("Autoavaliação salva"); }));

  app.querySelectorAll("[data-opcao]").forEach((b) => (b.onclick = () => {
    const [i, j] = b.dataset.opcao.split(":").map(Number); respostasSimulado[i] = j; renderizar(); }));
  app.querySelectorAll("[data-aberta]").forEach((t) => (t.oninput = () => { abertasSimulado[t.dataset.aberta] = t.value; }));
  const btnCorrigir = $("#btn-corrigir");
  if (btnCorrigir) btnCorrigir.onclick = () => {
    const s = DADOS.simulados.find((x) => x.id === parametro);
    if (Object.keys(respostasSimulado).length < s.questoes.length) { toast("Responde todas as questões primeiro"); return; }
    const erradas = s.questoes.map((q, i) => (respostasSimulado[i] === q.certa ? null : i)).filter((x) => x !== null);
    const nota = s.questoes.length - erradas.length;
    resultadoSimulado = { id: s.id, nota, total: s.questoes.length + s.abertas.length, erradas, abertasOk: {} };
    estado.simulados.push({ id: s.id, nota, total: resultadoSimulado.total, erradas,
      quando: new Date().toLocaleDateString("pt-BR") });
    salvar(); renderizar(); toast(`Nota salva: ${nota}/${resultadoSimulado.total}`);
  };
  app.querySelectorAll("[data-aberta-ok]").forEach((b) => (b.onclick = () => {
    const i = b.dataset.abertaOk;
    if (!resultadoSimulado.abertasOk[i]) { resultadoSimulado.abertasOk[i] = true; resultadoSimulado.nota++;
      const ult = estado.simulados[estado.simulados.length - 1]; if (ult) ult.nota = resultadoSimulado.nota; salvar(); }
    renderizar(); }));
  const btnRefazer = $("#btn-refazer");
  if (btnRefazer) btnRefazer.onclick = () => { respostasSimulado = {}; abertasSimulado = {}; resultadoSimulado = null; renderizar(); };

  app.querySelectorAll("[data-projeto]").forEach((b) => (b.onclick = () => {
    const [pid, idx] = b.dataset.projeto.split(":");
    estado.projetos[pid] = estado.projetos[pid] || {};
    estado.projetos[pid][idx] = !estado.projetos[pid][idx];
    if (!estado.projetos[pid][idx]) delete estado.projetos[pid][idx];
    salvar(); renderizar(); }));

  const form = $("#form-candidatura");
  if (form) form.onsubmit = (e) => {
    e.preventDefault();
    estado.candidaturas.push({ id: "cand-" + Date.now(),
      empresa: $("#cand-empresa").value.trim(), vaga: $("#cand-vaga").value.trim(),
      link: $("#cand-link").value.trim(), proximo: $("#cand-proximo").value.trim(),
      etapa: "Aplicado", data: new Date().toLocaleDateString("pt-BR") });
    salvar(); renderizar(); toast("Candidatura salva no funil ✓");
  };
  app.querySelectorAll("[data-etapa-candidatura]").forEach((sel) => (sel.onchange = () => {
    const c = estado.candidaturas.find((x) => x.id === sel.dataset.etapaCandidatura);
    if (c) { c.etapa = sel.value; salvar(); renderizar(); toast(`Movida para ${sel.value}`); } }));
  app.querySelectorAll("[data-excluir-candidatura]").forEach((b) => (b.onclick = () => {
    estado.candidaturas = estado.candidaturas.filter((x) => x.id !== b.dataset.excluirCandidatura);
    salvar(); renderizar(); toast("Candidatura excluída"); }));
  app.querySelectorAll("[data-kit]").forEach((t) => (t.oninput = () => { estado.kit[t.dataset.kit] = t.value; salvar(); }));
}

/* ---------- 14) Início ---------- */
montarNav();
renderizar();
rodarSplash(false);
