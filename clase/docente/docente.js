// Panel del docente de «Juegos de clase» (12-12-2026, sin publicar).
// La cuenta (servidor) guarda clases, números de lista, equipos, partidas y criterios.
// Los NOMBRES de los alumnos se guardan solo en este navegador: localStorage "docentes:nombres:<clase>".
(() => {
const API = window.DOCENTES_API !== undefined ? window.DOCENTES_API : location.hostname === "rumboalsaber.app" ? "https://rumbo-docentes.rumbo-juegos-clase.workers.dev/api" : "/api";
const LOCAL = /^(127\.0\.0\.1|localhost)$/.test(location.hostname);
const $ = s => document.querySelector(s);
const EQ = [
  { id: "rojo", es: "Rojos", c: "var(--c1)" }, { id: "azul", es: "Azules", c: "var(--c2)" },
  { id: "verde", es: "Verdes", c: "var(--c3)" }, { id: "amarillo", es: "Amarillos", c: "var(--c4)" },
  { id: "morado", es: "Morados", c: "var(--c5)" }, { id: "turquesa", es: "Turquesas", c: "var(--c6)" },
  { id: "naranja", es: "Naranjas", c: "#e8792a" }, { id: "rosa", es: "Rosas", c: "#d9568f" },
];
const JUEGOS = { "gran-reto": "Gran Reto", carrera: "Carrera de equipos", parejas: "Parejas", clasifica: "Clasifica", ordena: "Ordena",
  pizarritas: "Pizarritas", "palabra-secreta": "Palabra secreta", dibuja: "Dibuja y adivina", apuesta: "Apuesta segura",
  reloj: "El reloj", tabletas: "Reto con Chromebook", "tabletas-pizarritas": "Pizarritas con Chromebook", "tabletas-clasifica": "Clasifica con Chromebook", "tabletas-ordena": "Ordena con Chromebook", "tabletas-reloj": "El reloj con Chromebook", "tabletas-carrera": "Carrera con Chromebook", ruleta: "Ruleta de la clase" };
const AREAS = { mates: "Matemáticas", llengua: "Lengua", medi: "Ciencias", angles: "Inglés", catala: "Catalán" };
const COLOR_CLASE = ["var(--c1)", "var(--c2)", "var(--c3)", "var(--c4)", "var(--c5)", "var(--c6)"];

let token = localStorage.getItem("docentes:token") || "";
let estado = { correo: "", clases: [], actual: null, detalle: null, pestana: "alumnos" };
let correoPendiente = "";

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
function aviso(t) { const a = $("#aviso"); a.textContent = t; a.hidden = false; clearTimeout(aviso.t); aviso.t = setTimeout(() => a.hidden = true, 2600); }

async function api(ruta, metodo = "GET", datos) {
  // si el servidor no contesta en 15 s, se avisa en lugar de quedarse esperando sin decir nada (Andrés, 12-12)
  const corta = new AbortController(), t = setTimeout(() => corta.abort(), 15000);
  let r;
  try {
    r = await fetch(API + ruta, { method: metodo, signal: corta.signal,
      headers: { "Content-Type": "application/json", ...(token ? { Authorization: "Bearer " + token } : {}) },
      body: datos === undefined ? undefined : JSON.stringify(datos) });
  } catch (e) {
    throw new Error("No se puede conectar con el servidor y no se ha enviado nada. Puede ser un corte de tu conexión o de tu operador; vuelve a intentarlo en un rato o desde otra red.");
  } finally { clearTimeout(t); }
  let j = {}; try { j = await r.json(); } catch {}
  if (r.status === 401 && token) { token = ""; localStorage.removeItem("docentes:token"); muestraEntrada(); }
  if (!r.ok) throw new Error(j.error || "No se ha podido hacer");
  return j;
}

// ---------- entrada ----------
// aviso de la entrada con la señal roja de vinilo (vacío = se borra)
function avisoEntrada(t) { const p = $("#error-entrada"); p.classList.toggle("con-aviso", !!t);
  p.innerHTML = t ? `<img src="../img/juegos/aviso.webp" alt="" width="320" height="320"><span>${esc(t)}</span>` : ""; }
function muestraEntrada() { $("#panel").hidden = true; $("#entrada").hidden = false; $("#f-correo").hidden = false; $("#f-codigo").hidden = true; $("#correo").focus(); }
$("#f-correo").addEventListener("submit", async e => {
  e.preventDefault(); avisoEntrada("");
  const b = e.submitter || e.target.querySelector("button"), txt = b.textContent; b.disabled = true; b.textContent = "Enviando el código…"; $("#enviando").hidden = false;
  try {
    correoPendiente = $("#correo").value.trim();
    const r = await api("/entrar", "POST", { correo: correoPendiente });
    $("#a-correo").textContent = correoPendiente;
    $("#f-correo").hidden = true; $("#f-codigo").hidden = false; $("#codigo").value = ""; $("#codigo").focus();
    $("#prueba").hidden = !r.codigoPrueba;
    if (r.codigoPrueba) $("#prueba").innerHTML = `<b>Prueba en el ordenador:</b> no se envía ningún correo. Tu código es <b>${esc(r.codigoPrueba)}</b>.`;
  } catch (err) { avisoEntrada(err.message); }
  b.disabled = false; b.textContent = txt; $("#enviando").hidden = true;
});
$("#f-codigo").addEventListener("submit", async e => {
  e.preventDefault(); avisoEntrada("");
  try {
    const r = await api("/verificar", "POST", { correo: correoPendiente, codigo: $("#codigo").value });
    token = r.token; localStorage.setItem("docentes:token", token);
    await arranca();
  } catch (err) { avisoEntrada(err.message); }
});
$("#codigo").addEventListener("input", e => { e.target.value = e.target.value.replace(/\D/g, "").slice(0, 6); if (e.target.value.length === 6) $("#f-codigo").requestSubmit(); });
$("#otro-correo").onclick = () => { avisoEntrada(""); $("#f-codigo").hidden = true; $("#f-correo").hidden = false; };

// ---------- panel ----------
// nombre o apodo del docente: se ve arriba en la página de juegos (Andrés, 12-12)
function pintaNombre() { const nom = estado.nombre || estado.correo.split("@")[0];
  $("#mi-nombre").textContent = nom; $("#avatar").textContent = (nom[0] || "M").toUpperCase(); }
$("#cambia-nombre").onclick = () => { $("#nuevo-nombre").value = estado.nombre || estado.correo.split("@")[0];
  $("#f-nombre").hidden = false; $("#cambia-nombre").hidden = true; $("#nuevo-nombre").focus(); $("#nuevo-nombre").select(); };
$("#cancela-nombre").onclick = () => { $("#f-nombre").hidden = true; $("#cambia-nombre").hidden = false; };
$("#f-nombre").addEventListener("submit", async e => { e.preventDefault();
  try { const r = await api("/yo", "PUT", { nombre: $("#nuevo-nombre").value }); estado.nombre = r.nombre; pintaNombre();
    $("#f-nombre").hidden = true; $("#cambia-nombre").hidden = false; aviso("Nombre guardado"); } catch (err) { aviso(err.message); } });
async function arranca() {
  if (!token) return muestraEntrada();
  try { const yo = await api("/yo"); estado.correo = yo.correo; estado.nombre = yo.nombre || ""; estado.clases = yo.clases; try { localStorage.setItem("docentes:yo", JSON.stringify({ correo: yo.correo, nombre: yo.nombre || "" })); } catch {} }
  catch { return; }
  $("#entrada").hidden = true; $("#panel").hidden = false;
  const [u, d] = estado.correo.split("@");
  $("#correo-oculto").textContent = u.slice(0, 1) + "•••••@" + d;
  pintaNombre(); pintaSobre(); muestraBeta();
  let deJuegos = null; try { deJuegos = (JSON.parse(localStorage.getItem("juegos:clase") || "null") || {}).id; } catch {}
  const guardada = deJuegos || localStorage.getItem("docentes:clase");
  await eligeClase(estado.clases.find(c => c.id === guardada) ? guardada : estado.clases[0]?.id);
}

function pintaLista() {
  $("#lista-clases").innerHTML = estado.clases.map((c, i) =>
    `<button class="clase-bt${c.id === estado.actual ? " on" : ""}" data-id="${c.id}"><i style="background:${COLOR_CLASE[i % 6]}"></i><span>${esc(c.nombre)}</span><small>${c.alumnos} alumnos</small></button>`).join("");
  $("#lista-clases").querySelectorAll("button").forEach(b => b.onclick = () => eligeClase(b.dataset.id));
  const on = $("#lista-clases .on"); if (on) on.scrollIntoView({ block: "nearest" });
  $("#sin-clases").hidden = estado.clases.length > 0; $("#vista-clase").hidden = !estado.actual;
  $("#vista-novedades").hidden = true; $("#novedades-bt").classList.remove("on");
}

// ---------- novedades (sobre del lado; la última leída se guarda en este navegador) ----------
const NOV = window.NOVEDADES || [];
function pintaSobre() { let leida = localStorage.getItem("docentes:novedades:leida"); const i = NOV.findIndex(n => n.id === leida);
  const nuevas = i < 0 ? NOV.length : i; const b = $("#n-nuevas"); b.hidden = !nuevas; b.textContent = nuevas;
  $("#novedades-bt").setAttribute("aria-label", "Novedades" + (nuevas ? ` (${nuevas} sin leer)` : "")); }
function abreNovedades() {
  const leida = localStorage.getItem("docentes:novedades:leida"), hasta = NOV.findIndex(n => n.id === leida);
  $("#lista-novedades").innerHTML = NOV.map((n, i) => `<article class="nov${hasta < 0 || i < hasta ? " nueva" : ""}">
    <div class="nov-cab"><small>${esc(n.fecha)}</small>${hasta < 0 || i < hasta ? `<span class="etq">Nueva</span>` : ""}</div>
    <h2>${esc(n.titulo)}</h2><p>${esc(n.texto)}</p>${n.enlace ? `<a class="bt" href="${n.enlace}">${esc(n.boton || "Ver")}</a>` : ""}</article>`).join("")
    || `<p class="sub">Todavía no hay novedades.</p>`;
  $("#sin-clases").hidden = true; $("#vista-clase").hidden = true; $("#vista-novedades").hidden = false;
  document.querySelectorAll(".clase-bt.on").forEach(b => b.classList.remove("on")); $("#novedades-bt").classList.add("on");
  if (NOV.length) localStorage.setItem("docentes:novedades:leida", NOV[0].id); pintaSobre(); }
$("#novedades-bt").onclick = abreNovedades;

async function eligeClase(id) {
  estado.actual = id || null; estado.detalle = null;
  if (id) { localStorage.setItem("docentes:clase", id); estado.detalle = await api("/clases/" + id);
    // la clase abierta aquí es donde se guardan las partidas de la página de juegos (Andrés, 12-12)
    const d = estado.detalle, cl = d.clase || d; try { localStorage.setItem("juegos:clase", JSON.stringify({ id: cl.id || id, nombre: cl.nombre, equipos: (((cl.config || {}).equipos) || []).map(e => e.alumnos || []) })); } catch {} }
  pintaLista(); if (id) pintaClase();
}

const nombres = id => { try { return JSON.parse(localStorage.getItem("docentes:nombres:" + id) || "{}"); } catch { return {}; } };
const guardaNombres = (id, n) => localStorage.setItem("docentes:nombres:" + id, JSON.stringify(n));
const nombreDe = (n, num) => n[num] ? `${num}. ${n[num]}` : `N.º ${num}`;
const equiposDe = c => (c.config && Array.isArray(c.config.equipos)) ? c.config.equipos : [];

function pintaClase() {
  const c = estado.detalle, eqs = equiposDe(c);
  $("#c-nombre").textContent = c.nombre;
  $("#c-sub").textContent = `${c.curso}.º de Primaria · ${c.alumnos} alumnos · ${eqs.length ? eqs.length + " equipos" : "sin equipos"}`;
  document.querySelectorAll(".pestanas button").forEach(b => { b.setAttribute("aria-selected", b.dataset.p === estado.pestana); b.onclick = () => { estado.pestana = b.dataset.p; pintaClase(); }; });
  document.querySelectorAll(".pestana").forEach(p => p.hidden = p.id !== "p-" + estado.pestana);
  ({ alumnos: pAlumnos, equipos: pEquipos, resultados: pResultados, criterios: pCriterios, ajustes: pAjustes })[estado.pestana](c);
}

// ----- Alumnos -----
function pAlumnos(c) {
  const n = nombres(c.id);
  $("#p-alumnos").innerHTML = `<div class="caja"><h2>Lista de la clase</h2>
    <p class="sub">Escribe los nombres si quieres. Se guardan solo en este ordenador.</p>
    <div class="alumnos">${Array.from({ length: c.alumnos }, (_, i) => i + 1).map(k =>
      `<label class="alumno"><span class="num">${k}</span><input data-k="${k}" maxlength="30" value="${esc(n[k] || "")}" placeholder="N.º ${k}" aria-label="Alumno ${k}"></label>`).join("")}</div>
    <p class="candado">🔒 <b>Los nombres no salen de este aparato.</b> En la cuenta solo se guarda el número de lista. En otro ordenador verás los números hasta que vuelvas a escribirlos o a pegar la lista.</p></div>
    <div class="caja"><h2>Pegar una lista</h2><p class="sub">Un nombre por línea, en el orden de la lista.</p>
    <textarea id="pegar" placeholder="Lucía M.&#10;Hugo R.&#10;…"></textarea>
    <div class="fila" style="margin-top:12px"><button class="bt peq" id="usar-lista">Usar esta lista</button><button class="bt sec peq" id="borrar-nombres">Borrar los nombres de este aparato</button></div></div>`;
  $("#p-alumnos").querySelectorAll("input[data-k]").forEach(inp => inp.oninput = () => { const m = nombres(c.id); const v = inp.value.trim(); if (v) m[inp.dataset.k] = v; else delete m[inp.dataset.k]; guardaNombres(c.id, m); });
  $("#usar-lista").onclick = () => {
    const lineas = $("#pegar").value.split(/\r?\n/).map(s => s.trim()).filter(Boolean).slice(0, c.alumnos);
    if (!lineas.length) return aviso("La lista está vacía");
    const m = {}; lineas.forEach((s, i) => m[i + 1] = s.slice(0, 30)); guardaNombres(c.id, m); pAlumnos(c); aviso("Nombres guardados en este aparato");
  };
  $("#borrar-nombres").onclick = () => { if (confirm("¿Borrar los nombres de esta clase de este aparato?")) { localStorage.removeItem("docentes:nombres:" + c.id); pAlumnos(c); } };
}

// ----- Equipos -----
async function guardaConfig(c, config) {
  const r = await api("/clases/" + c.id, "PUT", { config });
  c.config = r.config; const l = estado.clases.find(x => x.id === c.id); if (l) l.config = r.config;
  // si los juegos de este aparato usan esta clase, se les pasan los equipos nuevos
  try { const jc = JSON.parse(localStorage.getItem("juegos:clase") || "null"); if (jc && jc.id === c.id) { jc.equipos = ((r.config || {}).equipos || []).map(e => e.alumnos || []); localStorage.setItem("juegos:clase", JSON.stringify(jc)); } } catch {}
}
function pEquipos(c) {
  const eqs = equiposDe(c), n = nombres(c.id), num = eqs.length || 4;
  const enEquipo = {}; eqs.forEach((e, i) => (e.alumnos || []).forEach(a => enEquipo[a] = i));
  const sueltos = Array.from({ length: c.alumnos }, (_, i) => i + 1).filter(a => enEquipo[a] === undefined);
  $("#p-equipos").innerHTML = `<div class="caja"><h2>Equipos</h2><p class="sub">Los juegos de pizarra usan estos equipos. Cambia a un alumno de equipo con su desplegable.</p>
    <div class="fila"><label style="margin:0">Número de equipos</label>
    <select id="n-eq" style="width:auto">${[2, 3, 4, 5, 6].map(k => `<option${k === num ? " selected" : ""}>${k}</option>`).join("")}</select>
    <button class="bt peq" id="azar">Repartir al azar</button>${eqs.length ? `<button class="bt sec peq" id="sin-eq">Quitar los equipos</button>` : ""}</div>
    ${eqs.length ? `<div class="equipos">${eqs.map((e, i) => `<div class="equipo" style="--c:${EQ[i].c}"><h3>${EQ[i].es}</h3><ul>${(e.alumnos || []).map(a =>
      `<li><span class="num">${a}</span><span class="nom">${esc(n[a] || "")}</span><select data-a="${a}" aria-label="Equipo del alumno ${a}">${eqs.map((_, k) => `<option value="${k}"${k === i ? " selected" : ""}>${EQ[k].es}</option>`).join("")}</select></li>`).join("")}</ul></div>`).join("")}</div>`
      : `<p class="sub" style="margin-top:18px">Aún no hay equipos. Elige cuántos y pulsa «Repartir al azar».</p>`}
    ${eqs.length && sueltos.length ? `<p class="sub">Sin equipo: ${sueltos.map(a => "n.º " + a).join(", ")}. Vuelve a repartir para incluirlos.</p>` : ""}</div>`;
  $("#azar").onclick = async () => {
    const k = +$("#n-eq").value, lista = Array.from({ length: c.alumnos }, (_, i) => i + 1);
    for (let i = lista.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [lista[i], lista[j]] = [lista[j], lista[i]]; }
    const nuevos = Array.from({ length: k }, (_, i) => ({ color: EQ[i].id, alumnos: [] }));
    lista.forEach((a, i) => nuevos[i % k].alumnos.push(a)); nuevos.forEach(e => e.alumnos.sort((x, y) => x - y));
    await guardaConfig(c, { ...c.config, equipos: nuevos }); pintaClase(); aviso("Equipos guardados");
  };
  const q = $("#sin-eq"); if (q) q.onclick = async () => { const cf = { ...c.config }; delete cf.equipos; await guardaConfig(c, cf); pintaClase(); };
  $("#p-equipos").querySelectorAll("select[data-a]").forEach(s => s.onchange = async () => {
    const a = +s.dataset.a, dest = +s.value, cf = structuredClone(c.config);
    cf.equipos.forEach(e => e.alumnos = e.alumnos.filter(x => x !== a)); cf.equipos[dest].alumnos.push(a); cf.equipos[dest].alumnos.sort((x, y) => x - y);
    await guardaConfig(c, cf); pintaClase();
  });
}

// ----- Resultados -----
function pResultados(c) {
  const P = c.partidas || [], n = nombres(c.id);
  if (!P.length) {
    $("#p-resultados").innerHTML = `<div class="caja vacio" style="margin:0 auto"><h2>Aún no hay partidas</h2>
      <p class="sub">Cuando juguéis con esta clase elegida, cada partida se guardará sola aquí.</p>
      ${LOCAL ? `<button class="bt" id="demo" style="margin-top:18px">Añadir partidas de prueba</button><p class="nota">Solo en la prueba del ordenador.</p>` : ""}</div>`;
    const d = $("#demo"); if (d) d.onclick = () => partidasPrueba(c);
    return;
  }
  // totales
  let ac = 0, to = 0; const porArea = {}, porJuego = {}, preg = {}, alum = {};
  for (const p of P) {
    porArea[p.area || "—"] = (porArea[p.area || "—"] || 0) + 1;
    const d = p.datos || {};
    for (const [eq, v] of Object.entries(d.equipos || {})) {
      ac += v.aciertos || 0; to += v.total || 0;
      const j = porJuego[p.juego] ||= {}; const e = j[eq] ||= { a: 0, t: 0 }; e.a += v.aciertos || 0; e.t += v.total || 0;
    }
    for (const q of d.preguntas || []) { const k = q.texto; const x = preg[k] ||= { texto: q.texto, area: p.area, tema: p.tema, a: 0, t: 0 }; x.a += q.aciertos || 0; x.t += q.total || 0; }
    for (const [a, v] of Object.entries(d.alumnos || {})) { const x = alum[a] ||= { a: 0, t: 0, p: 0 }; x.a += v.aciertos || 0; x.t += v.total || 0; x.p++; }
    if (!Object.keys(d.equipos || {}).length) for (const v of Object.values(d.alumnos || {})) { ac += v.aciertos || 0; to += v.total || 0; }
  }
  const pct = (a, t) => t ? Math.round(a * 100 / t) : 0;
  const area = Object.entries(porArea).sort((a, b) => b[1] - a[1])[0];
  const flojas = Object.values(preg).filter(x => x.t >= 1).map(x => ({ ...x, p: pct(x.a, x.t) })).sort((a, b) => a.p - b.p);
  const eqs = equiposDe(c), eqDe = {}; eqs.forEach((e, i) => (e.alumnos || []).forEach(a => eqDe[a] = i));
  const usados = EQ.filter(e => Object.values(porJuego).some(j => j[e.id]));
  const desde = new Date(Math.min(...P.map(p => p.fecha))).toLocaleDateString("es-ES", { day: "numeric", month: "long" });

  $("#p-resultados").innerHTML = `
  <div class="fichas">
    <div class="ficha"><small>Partidas jugadas</small><b>${P.length}</b><small>desde el ${desde}</small></div>
    <div class="ficha"><small>Aciertos de la clase</small><b>${pct(ac, to)} %</b><small>${ac} de ${to} respuestas</small></div>
    <div class="ficha"><small>Asignatura más jugada</small><b style="font-size:clamp(24px,2.2vw,34px)">${esc(AREAS[area[0]] || area[0])}</b><small>${area[1]} ${area[1] === 1 ? "partida" : "partidas"}</small></div>
    <div class="ficha"><small>Para repasar</small><b>${flojas.filter(x => x.p < 50).length}</b><small>preguntas con menos del 50 %</small></div>
  </div>
  <div class="dos">
    <div class="caja"><h2>Aciertos por equipo y juego</h2><p class="sub">Porcentaje de respuestas correctas</p>
      <div class="leyenda">${usados.map(e => `<span><i style="background:${e.c}"></i>${e.es}</span>`).join("")}</div>
      <div class="grafica">${Object.entries(porJuego).map(([j, v]) => `<div class="juego"><div class="nombre"><img src="../img/juegos/${esc(j)}.webp" alt="">${esc(JUEGOS[j] || j)}</div>
        <div class="barras">${usados.filter(e => v[e.id]).map(e => { const p = pct(v[e.id].a, v[e.id].t);
          return `<div class="barra" title="${e.es}: ${p} % (${v[e.id].a} de ${v[e.id].t})"><i style="width:${p * .8}%;background:${e.c}"></i>${p} %</div>`; }).join("")}</div></div>`).join("")}</div></div>
    <div class="caja"><h2>Lo que más les cuesta</h2><p class="sub">Preguntas con menos aciertos de toda la clase</p>
      ${flojas.length ? `<ul class="cuesta">${flojas.slice(0, 6).map(x => `<li><span>${esc(x.texto)}</span><small>${esc(AREAS[x.area] || "")}${x.tema ? " · " + esc(x.tema) : ""}</small><b>${x.p} %</b></li>`).join("")}</ul>`
        : `<p class="sub">Todavía hay pocas respuestas por pregunta.</p>`}</div>
  </div>
  <div class="caja"><h2>Por alumno</h2><p class="sub">Aciertos en los juegos con Chromebook</p>
    ${Object.keys(alum).length ? `<div class="tabla-scroll"><table><thead><tr><th>Alumno</th><th>Equipo</th><th>Aciertos</th><th>Partidas</th></tr></thead><tbody>
      ${Object.entries(alum).sort((a, b) => a[0] - b[0]).map(([a, v]) => `<tr><td><span class="num" style="display:inline-grid;margin-right:8px">${a}</span>${esc(n[a] || "")}</td>
        <td>${eqDe[a] !== undefined ? `<span class="chip" style="background:${EQ[eqDe[a]].c}">${EQ[eqDe[a]].es}</span>` : "—"}</td><td>${pct(v.a, v.t)} %</td><td>${v.p}</td></tr>`).join("")}</tbody></table></div>`
      : `<p class="sub">Aún no habéis jugado con Chromebook con esta clase.</p>`}
  </div>
  ${LOCAL ? `<p class="nota"><button class="enlace" id="demo">Añadir más partidas de prueba</button></p>` : ""}`;
  const d = $("#demo"); if (d) d.onclick = () => partidasPrueba(c);
}

async function partidasPrueba(c) {
  const eqs = equiposDe(c).length ? equiposDe(c).map(e => e.color) : ["rojo", "azul", "verde", "amarillo"];
  const preguntas = [["¿Cuánto es 56 : 7?", "mates", "Dividir"], ["¿Qué palabra es aguda?", "llengua", "Acentos"], ["Un año bisiesto tiene…", "mates", "El tiempo"],
    ["«Grandfather» es…", "angles", "Family"], ["Fracción mayor: 2/3 o 3/4", "mates", "Fracciones"], ["¿Qué planeta es el más grande?", "medi", "El universo"]];
  const juegos = ["gran-reto", "parejas", "palabra-secreta", "carrera", "tabletas"];
  for (let k = 0; k < 6; k++) {
    const j = juegos[k % juegos.length], q = preguntas.filter((_, i) => (i + k) % 2 === 0);
    const datos = { equipos: {}, preguntas: q.map(([texto]) => ({ texto, aciertos: Math.floor(Math.random() * 4), total: 4 })) };
    eqs.forEach(e => { const t = 6; datos.equipos[e] = { puntos: Math.floor(Math.random() * 600), aciertos: 2 + Math.floor(Math.random() * 5), total: t }; });
    if (j === "tabletas") { datos.alumnos = {}; for (let a = 1; a <= c.alumnos; a++) datos.alumnos[a] = { aciertos: Math.floor(Math.random() * 9), total: 8 }; }
    await api(`/clases/${c.id}/partidas`, "POST", { juego: j, area: q[0][1], tema: q[0][2], datos });
  }
  await eligeClase(c.id); aviso("Partidas de prueba añadidas");
}

// ----- Criterios -----
function pCriterios(c) {
  const K = c.criterios || [], n = nombres(c.id), nota = {};
  (c.notas || []).forEach(x => nota[x.criterio + ":" + x.alumno] = x.valor);
  $("#p-criterios").innerHTML = `<div class="caja"><h2>Tus criterios</h2><p class="sub">Puntúa de 1 a 3 lo que quieras observar: participa, coopera, explica su respuesta… Toca el mismo cuadro para quitar la nota.</p>
    <form class="fila" id="f-crit"><input id="nuevo-crit" maxlength="40" placeholder="Nuevo criterio" style="max-width:320px"><button class="bt peq">Añadir</button>
    ${K.length ? `<button type="button" class="bt sec peq" id="csv">Descargar CSV</button><button type="button" class="bt sec peq" onclick="print()">Imprimir</button>` : ""}</form></div>
    ${K.length ? `<div class="caja tabla-scroll"><table><thead><tr><th>Alumno</th>${K.map(k => `<th>${esc(k.nombre)} <button class="enlace peligro" data-borra="${k.id}" title="Quitar el criterio" aria-label="Quitar ${esc(k.nombre)}">✕</button></th>`).join("")}</tr></thead><tbody>
      ${Array.from({ length: c.alumnos }, (_, i) => i + 1).map(a => `<tr><td><span class="num" style="display:inline-grid;margin-right:8px">${a}</span>${esc(n[a] || "")}</td>${K.map(k => {
        const v = nota[k.id + ":" + a] || 0;
        return `<td><div class="puntos">${[1, 2, 3].map(p => `<button data-k="${k.id}" data-a="${a}" data-v="${p}" class="${p <= v ? "on" + v : ""}" aria-label="${esc(k.nombre)}, alumno ${a}: ${p}"></button>`).join("")}</div></td>`; }).join("")}</tr>`).join("")}
    </tbody></table></div>` : ""}`;
  $("#f-crit").onsubmit = async e => { e.preventDefault(); const v = $("#nuevo-crit").value.trim(); if (!v) return;
    try { await api(`/clases/${c.id}/criterios`, "POST", { nombre: v }); await eligeClase(c.id); } catch (err) { aviso(err.message); } };
  $("#p-criterios").querySelectorAll("[data-borra]").forEach(b => b.onclick = async () => {
    if (!confirm("¿Quitar este criterio y sus notas?")) return; await api("/criterios/" + b.dataset.borra, "DELETE"); await eligeClase(c.id); });
  $("#p-criterios").querySelectorAll(".puntos button").forEach(b => b.onclick = async () => {
    const k = b.dataset.k, a = +b.dataset.a, actual = nota[k + ":" + a] || 0, v = +b.dataset.v === actual ? 0 : +b.dataset.v;
    await api(`/criterios/${k}/nota`, "PUT", { alumno: a, valor: v });
    c.notas = (c.notas || []).filter(x => !(x.criterio === k && x.alumno === a)); c.notas.push({ criterio: k, alumno: a, valor: v }); pCriterios(c);
  });
  const csv = $("#csv"); if (csv) csv.onclick = () => {
    const filas = [["N.º", "Nombre", ...K.map(k => k.nombre)]];
    for (let a = 1; a <= c.alumnos; a++) filas.push([a, n[a] || "", ...K.map(k => nota[k.id + ":" + a] || "")]);
    descarga(`criterios-${c.nombre}.csv`, "﻿" + filas.map(f => f.map(x => `"${String(x).replace(/"/g, '""')}"`).join(";")).join("\r\n"), "text/csv");
  };
}

// ----- Ajustes de la clase -----
function pAjustes(c) {
  $("#p-ajustes").innerHTML = `<div class="caja" style="max-width:560px"><h2>Ajustes de la clase</h2>
    <form id="f-aj"><label>Nombre <input id="aj-nombre" maxlength="40" value="${esc(c.nombre)}" required></label>
    <label>Curso <select id="aj-curso">${[1, 2, 3, 4, 5, 6].map(k => `<option value="${k}"${k === c.curso ? " selected" : ""}>${k}.º</option>`).join("")}</select></label>
    <label>Número de alumnos <input id="aj-alumnos" type="number" min="1" max="40" value="${c.alumnos}" required></label>
    <div class="fila" style="margin-top:18px"><button class="bt">Guardar</button><button type="button" class="bt sec" id="borra-clase">Borrar esta clase</button></div></form></div>`;
  $("#f-aj").onsubmit = async e => { e.preventDefault();
    try { await api("/clases/" + c.id, "PUT", { nombre: $("#aj-nombre").value, curso: +$("#aj-curso").value, alumnos: +$("#aj-alumnos").value });
      const yo = await api("/yo"); estado.clases = yo.clases; await eligeClase(c.id); aviso("Guardado"); } catch (err) { aviso(err.message); } };
  $("#borra-clase").onclick = async () => {
    if (!confirm(`¿Borrar «${c.nombre}» con sus equipos, partidas y criterios? No se puede deshacer.`)) return;
    await api("/clases/" + c.id, "DELETE"); localStorage.removeItem("docentes:nombres:" + c.id);
    estado.clases = estado.clases.filter(x => x.id !== c.id); estado.pestana = "alumnos"; await eligeClase(estado.clases[0]?.id);
  };
}

// ---------- nueva clase ----------
function abreNueva() { $("#f-clase-nombre").value = ""; $("#f-curso").value = "4"; $("#f-alumnos").value = 24; $("#dlg-clase").showModal(); }
$("#nueva-clase").onclick = abreNueva; $("#nueva-clase-2").onclick = abreNueva;
$("#dlg-clase").addEventListener("close", async () => {
  if ($("#dlg-clase").returnValue !== "si") return;
  try { const c = await api("/clases", "POST", { nombre: $("#f-clase-nombre").value, curso: +$("#f-curso").value, alumnos: +$("#f-alumnos").value });
    estado.clases.push(c); estado.pestana = "alumnos"; await eligeClase(c.id); aviso("Clase creada"); } catch (err) { aviso(err.message); }
});

// ---------- cuenta ----------
function descarga(nombre, texto, tipo) { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([texto], { type: tipo })); a.download = nombre; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); }
$("#exportar").onclick = async () => { const d = await api("/exportar"); descarga("mis-datos-juegos-de-clase.json", JSON.stringify(d, null, 2), "application/json"); };
$("#salir").onclick = async () => { try { await api("/salir", "POST"); } catch {} token = ""; localStorage.removeItem("docentes:token"); muestraEntrada(); };
$("#borrar-cuenta").onclick = async () => {
  if (!confirm("¿Borrar tu cuenta con todas sus clases, partidas y criterios? No se puede deshacer.")) return;
  if (prompt("Para confirmarlo, escribe BORRAR") !== "BORRAR") return;
  await api("/cuenta", "DELETE");
  for (const c of estado.clases) localStorage.removeItem("docentes:nombres:" + c.id);
  token = ""; localStorage.removeItem("docentes:token"); localStorage.removeItem("docentes:clase"); muestraEntrada(); aviso("Cuenta borrada");
};

arranca();

// Ventana de bienvenida de la versión Beta: sale la primera vez que se entra en este aparato.
function muestraBeta(forzar) {
  const d = $("#dlg-beta"); if (!d || (!forzar && localStorage.getItem("docentes:beta:vista"))) return;
  $("#beta-ok").onclick = () => d.close();
  if (!d.open) d.showModal();
  try { localStorage.setItem("docentes:beta:vista", "1"); } catch {}
}
})();
