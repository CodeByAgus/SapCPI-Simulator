(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const uid = () => Math.random().toString(36).slice(2, 9);
const clone = o => JSON.parse(JSON.stringify(o));
const short = (s, n = 80) => { s = String(s ?? ''); return s.length > n ? s.slice(0, n) + '…' : s; };

/* ---------------- Plantillas de index.html ---------------- */
// Clona un <template> y lo completa: data-if="clave" (o "!clave") deja o quita el elemento,
// data-text="clave" pone el texto y data-href="clave" el enlace.
function tpl(id, vals = {}) {
  const f = document.getElementById(id).content.cloneNode(true);
  f.querySelectorAll('[data-if]').forEach(el => {
    const k = el.dataset.if, neg = k[0] === '!';
    if (!!vals[neg ? k.slice(1) : k] === neg) el.remove(); else el.removeAttribute('data-if');
  });
  f.querySelectorAll('[data-text]').forEach(el => { el.textContent = vals[el.dataset.text] ?? ''; });
  f.querySelectorAll('[data-href]').forEach(el => { el.href = vals[el.dataset.href] ?? '#'; });
  return f;
}
const meter = (el, d, t) => { el.querySelector('span').style.width = `${t ? Math.round(d / t * 100) : 0}%`; };

/* ---------------- Catálogo de las plataformas ---------------- */
// El contenido vive en sap-cpi/ y power-automate/. La landing solo necesita los ids y títulos para Mi avance:
// si se agregan clases, escenarios o cuestionarios en una plataforma, hay que actualizar este catálogo.
const PA = {
  href: 'power-automate/index.html', lessons: 20, quizzes: 20,
  esc: [
    ['bienvenida', 'Ejercicio_001: Bienvenida a un curso desde Forms'],
    ['normalizar', 'Ejercicio_002: Normalizar datos con expresiones'],
    ['pendientes', 'Ejercicio_003: Pedidos pendientes con Filter array y Select'],
    ['tickets-switch', 'Ejercicio_004: Derivar pedidos de soporte con Switch'],
    ['validar', 'Ejercicio_005: Validar datos y terminar con un error claro'],
    ['cobranzas', 'Ejercicio_006: Recordatorios de cobranza desde Excel'],
    ['compras-sp', 'Ejercicio_007: Solicitudes de compra desde SharePoint'],
    ['gastos', 'Ejercicio_008: Aprobación de gastos'],
    ['lead-dataverse', 'Ejercicio_009: Lead de un formulario a Dataverse y Teams'],
    ['dolar', 'Ejercicio_010: Alerta de cotización del dólar'],
    ['facturas-ia', 'Ejercicio_011: Leer facturas de proveedores con AI Builder'],
    ['rpa-erp', 'Cargar pedidos en un ERP sin API con RPA'],
    ['powerapps', 'Alta de empleados desde una app de Power Apps'],
    ['kpi-ventas', 'KPIs de ventas a Power BI con variables'],
    ['monitoreo', 'Monitorear servicios con HTTP y variables'],
    ['resumen-ia', 'Resumen semanal de reclamos con IA'],
    ['aprobacion-2-niveles', 'Aprobación en dos niveles'],
    ['onboarding', 'Onboarding de un empleado nuevo'],
    ['encuesta-ia', 'Clasificar encuestas de satisfacción con IA'],
    ['backup-csv', 'Respaldo semanal de clientes en CSV'],
  ],
};
const API = {
  href: 'conexiones/index.html', lessons: 8, quizzes: 8,
  esc: [
    ['producto', 'Ejercicio_001: Consultar un producto'],
    ['no-existe', 'Ejercicio_002: Entender un error'],
    ['leer-json', 'Ejercicio_003: Leer un dato anidado en JSON'],
    ['xml', 'Ejercicio_004: Pedir XML con una API key'],
    ['filtrar', 'Ejercicio_005: Filtrar y paginar con parámetros de consulta'],
    ['token', 'Ejercicio_006: Pedir un token con OAuth 2.0'],
    ['crear-pedido', 'Ejercicio_007: Crear un pedido con JSON y Bearer'],
    ['cancelar', 'Ejercicio_008: Cancelar un pedido con PATCH'],
  ],
};
const CC = {
  href: 'claude-code/index.html', lessons: 20, quizzes: 20,
  esc: [
    ['primera-sesion', 'Ejercicio_001: Tu primera sesión'],
    ['atajos', 'Ejercicio_002: Los atajos de la consola'],
    ['memoria', 'Ejercicio_003: Enseñarle una regla al proyecto'],
    ['prompt-especifico', 'Ejercicio_004: De un pedido vago a uno específico'],
    ['contexto', 'Ejercicio_005: Darle el contexto justo'],
    ['plan', 'Ejercicio_006: Planear antes de tocar el código'],
    ['skill', 'Ejercicio_007: Crear y usar una skill'],
    ['comando', 'Ejercicio_008: Un comando para el equipo'],
    ['subagente', 'Ejercicio_009: Un subagente que solo revisa'],
    ['paralelo', 'Ejercicio_010: Dos agentes en paralelo'],
    ['permisos', 'Ejercicio_011: Permisos: confiar y proteger'],
    ['hook-formato', 'Formatear después de cada edición'],
    ['hook-env', 'Un hook que protege el .env'],
    ['mcp', 'Traer un issue con MCP'],
    ['tdd', 'Primero el test'],
    ['commit', 'Commitear con un buen mensaje'],
    ['contexto-limpio', 'Cuidar el contexto'],
    ['modelo', 'El modelo justo para la tarea'],
    ['injection', 'Instrucciones escondidas'],
    ['flujo-completo', 'De punta a punta'],
  ],
};
const SAP = {
  href: 'sap-cpi/index.html', taller: 'sap-cpi/taller.html', lessons: 20, quizzes: 20, scenarios: 11, practice: 9,
  // Escenarios guiados y práctica extra del taller de iFlows
  esc: [
    ['b-001', 'Ejercicio_001: creación de iFlow y controles básicos'],
    ['b-001b', 'Ejercicio_001, segundo escenario: encriptado PGP'],
    ['b-002', 'Ejercicio_002: SFTP con desencriptación PGP y persistencia'],
    ['b-003', 'Ejercicio_003: enrutamiento, transformación y paralelo'],
    ['b-004', 'Ejercicio_004: consumo de una cola por AMQP'],
    ['b-odata', 'Ejercicio_004: consumo dinámico de OData'],
    ['b-006', 'Ejercicio_006: envío de un IDoc al backend'],
    ['b-007', 'Ejercicio_007: consumo de una función RFC'],
    ['b-008', 'Ejercicio_008: consumo de un Web Service SOAP'],
    ['b-009', 'Ejercicio_009: procesamiento de archivos SFTP'],
    ['b-010', 'Ejercicio_010: Open Connectors'],
    ['hola', 'Hola mundo por HTTPS'],
    ['json-xml', 'Pedido JSON a XML por SFTP'],
    ['router', 'Enrutar pedidos por país'],
    ['filter', 'Filtrar productos con stock'],
    ['groovy', 'Normalizar un cliente con Groovy'],
    ['enrich', 'Enriquecer un pedido con OData'],
    ['split', 'Procesar ítems uno por uno'],
    ['errores', 'Responder con un error controlado'],
    ['mapping', 'Mapear un pedido al formato del ERP'],
  ],
};
const sapDone = () => { try { return JSON.parse(localStorage.getItem('taller-iflows-v1') || '{}').done || {}; } catch (_) { return {}; } };
// Plataformas con tickets (BTP, ABAP, S/4HANA, KNIME, Power BI, SuccessFactors): vienen de plataforma/catalogo.js
const NEW = window.FD_PLATS || [];
const TOTAL_ESC = PA.esc.length + SAP.esc.length + CC.esc.length + API.esc.length + NEW.reduce((a, p) => a + p.esc.length, 0);

/* ---------------- Datos del usuario (en Supabase si está configurado; si no, en este navegador) ---------------- */
const KEY = 'flowdev-v1';
const blank = () => ({ progress: {}, flows: {}, quiz: {}, free: {} });
let db = { users: {}, session: null, guest: blank() };
try { const raw = localStorage.getItem(KEY); if (raw) db = { ...db, ...JSON.parse(raw) }; } catch (_) {}
/* Cuentas en Supabase: si config.js tiene url y anonKey, el avance de cada usuario se guarda en la tabla progress */
const SBC = window.FLOWDEV_SUPABASE || {}, sb = SBC.url && SBC.anonKey && window.supabase ? window.supabase.createClient(SBC.url, SBC.anonKey) : null;
let cloud = null, syncT = null;
const pick = o => ({ progress: o.progress || {}, flows: o.flows || {}, quiz: o.quiz || {}, free: o.free || {} });
const merge = (a, b) => ({ progress: { ...a.progress, ...b.progress }, flows: { ...a.flows, ...b.flows }, quiz: { ...a.quiz, ...b.quiz }, free: { ...a.free, ...b.free } });
async function pushCloud() {
  if (!sb || !cloud) return;
  // Combina con lo guardado (merge_progress en supabase/schema.sql) para que dos pestañas no se pisen el avance
  let { error } = await sb.rpc('merge_progress', { p: pick(cloud) });
  if (error && /merge_progress|PGRST202|function/i.test(error.message + error.code)) ({ error } = await sb.from('progress').upsert({ user_id: cloud.id, data: pick(cloud), updated_at: new Date().toISOString() }));
  if (error) toast('No se pudo guardar el avance en la nube: ' + error.message);
}
const persist = () => {
  try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (_) {}
  if (cloud) { clearTimeout(syncT); syncT = setTimeout(pushCloud, 800); }
};
async function loadCloud(user) {
  const { data: row, error } = await sb.from('progress').select('data').eq('user_id', user.id).maybeSingle();
  if (error) { toast('No se pudo leer tu avance: ' + error.message); return; }
  const remote = pick(row?.data || {}), local = pick(db.guest);
  cloud = { id: user.id, email: user.email, name: user.user_metadata?.name || user.user_metadata?.full_name || user.email.split('@')[0], ...merge(remote, local) };
  db.guest = blank(); db.session = null;
  try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (_) {}
  if (Object.keys(local.progress).length || !row) await pushCloud();
}
const me = () => cloud || (!sb && db.session && db.users[db.session]) || null;
const data = () => me() || db.guest;
async function hash(text) {
  if (window.crypto?.subtle) { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''); }
  let h = 5381; for (const ch of text) h = (Math.imul(h, 33) ^ ch.charCodeAt(0)) >>> 0; return 'x' + h.toString(16);
}
const mark = k => { if (!data().progress[k]) { data().progress[k] = Date.now(); persist(); } };

/* ---------------- Vistas: inicio, cuenta y Mi avance ---------------- */
const state = { view: 'home', auth: 'registro' };
const view = $('#view');
let toastT;
function toast(m) { const t = $('#toast'); t.textContent = m; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { t.hidden = true; }, 2800); }
function go(v, extra = {}) { Object.assign(state, { view: v }, extra); render(); window.scrollTo(0, 0); }

function renderNav() {
  document.querySelectorAll('#navLinks [data-go]').forEach(b => {
    if (b.dataset.go === state.view) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
  });
  const u = me();
  $('#navUser').replaceChildren(u
    ? tpl('tplNavIn', { initial: u.name.trim()[0]?.toUpperCase() || '?', firstName: u.name.split(' ')[0] })
    : tpl('tplNavOut'));
}

/* ---------------- Landing: qué es flowDev y carrusel infinito de plataformas ---------------- */
// Áreas (diseño 1c): carrusel con el scroll del navegador y snap al centro; la tarjeta activa (blanca) es la del medio.
// Hay una copia del set antes y otra después de las tarjetas originales, así siempre hay tarjetas a los dos lados;
// cuando el scroll se detiene sobre una copia, vuelve sin salto a la original. Las flechas dan la vuelta.
// "Ver área" abre la pantalla del área; tocar la tarjeta la trae al centro. Teclado: flechas y Tab.
function initAreas() {
  const sec = $('#areas'); if (!sec || !$('.ha-track', sec)) return;
  const track = $('.ha-track', sec), base = [...track.children], n = base.length, pad = x => String(x).padStart(2, '0');
  const copy = () => base.map(c => { const k = c.cloneNode(true); k.setAttribute('aria-hidden', 'true'); k.classList.add('ha-clone'); k.querySelectorAll('a,button').forEach(e => { e.tabIndex = -1; }); return k; });
  track.prepend(...copy()); track.append(...copy());
  const all = [...track.children];
  const bar = $('.ha-bar span', sec), count = $('.ha-count b', sec), status = $('#haStatus');
  const smooth = () => matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
  let pos = -1, settle = 0, lock = 0;
  const name = c => $('.ha-name', c).textContent;
  const paint = p => {
    if (p === pos) return; pos = p; const i = p % n;
    all.forEach((c, k) => {
      c.classList.toggle('is-active', k === p);
    });
    count.textContent = pad(i + 1); bar.style.transform = `translateX(${i * 100}%)`;
    status.textContent = `Área ${i + 1} de ${n}: ${name(base[i])}`;
  };
  // Scroll que deja la tarjeta p en el centro del carrusel
  const centerOf = p => { const t = track.getBoundingClientRect(), r = all[p].getBoundingClientRect(); return r.left - t.left + track.scrollLeft + r.width / 2; };
  const target = p => centerOf(p) - track.clientWidth / 2;
  const jump = p => { track.style.scrollSnapType = 'none'; track.scrollLeft = target(p); void track.offsetWidth; track.style.scrollSnapType = ''; paint(p); };
  // Mientras dura un movimiento hecho con las flechas no se corrige la posición (lock), para no cortar la animación
  const goTo = p => { lock = Date.now() + 700; track.scrollTo({ left: target(p), behavior: smooth() }); paint(p); };
  const nearest = () => { const mid = track.scrollLeft + track.clientWidth / 2; let b = 0, d = Infinity; all.forEach((c, k) => { const e = Math.abs(centerOf(k) - mid); if (e < d) { d = e; b = k; } }); return b; };
  const home = p => p < n ? p + n : p >= 2 * n ? p - n : p; // la misma tarjeta en el set original
  track.addEventListener('scroll', () => {
    paint(nearest());
    clearTimeout(settle); settle = setTimeout(function fix() { if (Date.now() < lock) { settle = setTimeout(fix, lock - Date.now()); return; } const p = nearest(); if (home(p) !== p) jump(home(p)); }, 160);
  }, { passive: true });
  const step = d => { if (home(pos) !== pos) jump(home(pos)); goTo(pos + d); };
  sec.addEventListener('click', e => {
    const b = e.target.closest('[data-ha]');
    if (b && (b.dataset.ha === 'prev' || b.dataset.ha === 'next')) { step(b.dataset.ha === 'next' ? 1 : -1); return; }
    const c = e.target.closest('.ha-card'); if (!c) return;
    const p = all.indexOf(c);
    if (b) { location.hash = 'area=' + c.dataset.area; return; } // "Ver área" abre la pantalla del área
    if (!e.target.closest('a') && p !== pos) goTo(p);
  });
  track.tabIndex = 0;
  track.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { step(1); e.preventDefault(); } else if (e.key === 'ArrowLeft') { step(-1); e.preventDefault(); } });
  track.addEventListener('focusin', e => { const c = e.target.closest('.ha-card'); if (c && !c.classList.contains('ha-clone') && all.indexOf(c) !== pos) goTo(all.indexOf(c)); });
  jump(n);
  // Si el ancho cambia (girar el celular, achicar la ventana), la activa vuelve al centro
  const ro = new ResizeObserver(() => { if (!track.isConnected) { ro.disconnect(); return; } jump(home(pos)); });
  ro.observe(track);
}

/* ---------------- Cursos por área: una pantalla por área con sus tecnologías en el orden sugerido ---------------- */
// what: qué es la herramienta, en palabras simples · how: cómo se practica en flowDev · start: etiqueta para quien arranca de cero
const AREA_INFO = [
  { slug: 'integracion', name: 'Integración y automatización', roles: 'Analista de integración · Consultor SAP · Automatización de procesos',
    intro: 'Hacer que los sistemas de una empresa se hablen entre sí y que las tareas repetitivas pasen solas.',
    plats: [
      { k: 'api', start: true, what: 'Cómo se comunican dos sistemas: un pedido HTTP, una respuesta en JSON, la autenticación y los errores. Es la base que usan todas las herramientas de integración.', how: 'Armás pedidos en un cliente HTTP simulado contra una API de práctica y leés lo que responde.' },
      { k: 'pa', what: 'La herramienta de Microsoft para automatizar tareas entre apps como Outlook, Excel, SharePoint y Teams, sin programar.', how: 'Armás cloud flows en un editor que imita al de Microsoft: un disparador, acciones, condiciones y expresiones.' },
      { k: 'btp', what: 'La plataforma en la nube de SAP. Ahí se crean los espacios de trabajo, se habilitan servicios y se configuran las conexiones que después usan las integraciones.', how: 'Configurás subcuentas, servicios, destinos, el Cloud Connector y permisos en un cockpit simulado.' },
      { k: 'sap', what: 'El servicio de SAP para integrar sistemas: recibe un mensaje, lo transforma y lo manda a otro sistema.', how: 'Diseñás iFlows en un lienzo con adaptadores, mapeos y scripts, y los probás con mensajes de ejemplo.' },
    ] },
  { slug: 'desarrollo', name: 'Desarrollo', roles: 'Desarrollador/a jr. · Soporte técnico',
    intro: 'Escribir y mantener el software que usa la empresa, con ayuda de la IA o en el lenguaje propio de SAP.',
    plats: [
      { k: 'cc', what: 'Un agente de IA que programa desde la terminal: lee el proyecto, edita archivos y ejecuta comandos con tu permiso.', how: 'Le das instrucciones en una consola simulada y aprendés a pedir bien, planificar, usar skills, permisos y hooks.' },
      { k: 'abap', what: 'El lenguaje de programación del ERP de SAP, con el que se hacen reportes y reglas de negocio a medida.', how: 'Escribís código en un editor como ABAP Development Tools; el simulador revisa la estructura del código.' },
    ] },
  { slug: 'finanzas', name: 'Finanzas y operaciones', roles: 'Analista contable · Compras · Operaciones',
    intro: 'Registrar lo que pasa en la empresa —compras, ventas, stock y facturas— en el sistema que usan las grandes empresas.',
    plats: [
      { k: 's4', what: 'El ERP de SAP, donde las empresas registran compras, ventas, inventario y contabilidad.', how: 'Cargás proveedores, pedidos de compra, entradas de mercancías y facturas en pantallas como las de SAP Fiori.' },
    ] },
  { slug: 'datos', name: 'Datos', roles: 'Analista de datos · BI',
    intro: 'Convertir planillas y bases de datos en reportes y tableros que ayudan a decidir.',
    plats: [
      { k: 'knime', what: 'Una herramienta para armar flujos de datos con nodos, sin programar: leer archivos, limpiar, unir y resumir.', how: 'Conectás nodos en un workflow y configurás cada uno para resolver pedidos de reportes.' },
      { k: 'pbi', what: 'La herramienta de Microsoft para armar tableros: preparar datos, relacionar tablas, calcular medidas y mostrar visuales.', how: 'Pasás por Power Query, el modelo, medidas en DAX y visuales en pantallas como las de Power BI Desktop.' },
    ] },
  { slug: 'personas', name: 'Personas y RRHH', roles: 'Analista de RRHH · HRIS',
    intro: 'Gestionar la vida de cada persona en la empresa: su ingreso, sus cambios de puesto, sus ausencias y sus objetivos.',
    plats: [
      { k: 'sf', what: 'El sistema de recursos humanos de SAP: legajos, ingresos, cambios de puesto, ausencias y evaluaciones.', how: 'Completás altas, promociones, vacaciones y objetivos en formularios como los de SuccessFactors.' },
    ] },
];
// Nombre, enlace y tamaño de cada curso, tomados del catálogo de la landing
const PLAT_FACTS = k => {
  const old = { api: ['Conexiones y APIs', API], pa: ['Power Automate', PA], sap: ['SAP CPI', SAP], cc: ['Claude Code', CC] }[k];
  if (old) return { name: old[0], href: old[1].href, lessons: old[1].lessons, esc: old[1].esc.length, final: false };
  const p = NEW.find(x => x.mark === k);
  return p && { name: p.name, href: p.href, lessons: p.lessons, esc: p.esc.length, final: true };
};
const escH = t => String(t ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function area() {
  const a = AREA_INFO.find(x => x.slug === state.area) || AREA_INFO[0];
  const f = document.createDocumentFragment(), wrap = document.createElement('div');
  wrap.innerHTML = `
  <section class="card ar-head">
    <a class="ar-back" href="#areas">← Cursos por área</a>
    <span class="pill">Área</span>
    <h1 class="display ar-t">${escH(a.name)}</h1>
    <p class="lead">${escH(a.intro)}</p>
    <p class="ar-roles"><span class="dim">Puestos donde se usa:</span> ${escH(a.roles)}</p>
  </section>
  <section class="card ar-list" aria-labelledby="arOrd">
    <h2 class="h2" id="arOrd">${a.plats.length > 1 ? 'Por dónde empezar' : 'El curso de esta área'}</h2>
    <ol class="ar-steps">${a.plats.map((p, i) => { const x = PLAT_FACTS(p.k); return `
      <li class="ar-item">
        <span class="ar-n mono">${String(i + 1).padStart(2, '0')}</span>
        <span class="mark" data-mark="${p.k}"></span>
        <div class="ar-body">
          <div class="ar-name"><h3>${escH(x.name)}</h3>${p.start ? '<span class="pill fill">Empezá de cero</span>' : ''}</div>
          <p>${escH(p.what)}</p>
          <p class="ar-how"><b>Cómo lo practicás:</b> ${escH(p.how)}</p>
          <p class="ar-meta mono">${x.lessons} clases · ${x.esc} escenarios · ${x.final ? 'proyecto final con certificado' : 'proyecto final: pronto'}</p>
        </div>
        <a class="btn${i === 0 ? '' : ' line'}" href="${x.href}">${i === 0 ? 'Empezar' : 'Ver curso'}</a>
      </li>`; }).join('')}
    </ol>
    <p class="ar-foot dim">Cada curso tiene el mismo recorrido: <b>Teoría</b> → <b>Escenarios de prueba</b> → <b>Proyecto final</b>. Podés hacerlos en el orden que quieras.</p>
  </section>
  <nav class="ar-other" aria-label="Otras áreas"><span>Otras áreas</span>${AREA_INFO.filter(x => x !== a).map(x => `<a href="#area=${x.slug}">${escH(x.name)}</a>`).join('')}</nav>`;
  f.append(...wrap.childNodes);
  document.title = `${a.name} · Cursos por área · flowDev`;
  return f;
}

const HOME_TITLE = document.title;
function home() {
  document.title = HOME_TITLE;
  const f = tpl('tplHome', { user: me(), nPlat: 4 + NEW.length, nEsc: TOTAL_ESC });
  // La portada entra con animación solo la primera vez que se abre en esta visita
  if (state.entered) $('[data-enter]', f)?.removeAttribute('data-enter'); else state.entered = true;
  homeCursos($('#homeCursos', f));
  return f;
}
// Cursos gratis destacados: el primero de cada nicho, con filtro por nicho
function homeCursos(box, nicho = 'todos') {
  const C = window.FD_CURSOS; if (!C || !box) return;
  const esc = t => String(t ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const name = Object.fromEntries(C.nichos);
  const list = nicho === 'todos' ? C.nichos.map(([k]) => C.cursos.find(c => c.n === k)).filter(Boolean).slice(0, 3) : C.cursos.filter(c => c.n === nicho).slice(0, 3);
  box.innerHTML = `<div class="h-chips" role="tablist" aria-label="Nichos">${[['todos', 'Todos'], ...C.nichos].map(([k, l]) => `<button type="button" role="tab" data-cursos="${k}" aria-selected="${k === nicho}">${esc(l)}</button>`).join('')}</div>
    <div class="h-course-grid">${list.map(c => `<a class="card h-course" href="${esc(c.url)}" target="_blank" rel="noopener">
      <div class="row sb"><span class="pill">${esc(name[c.n])}</span><span class="mono dim">${esc(c.h)}</span></div>
      <h3 class="h3">${esc(c.t)}</h3><p class="dim small">${esc(c.p)} · ${esc(c.idioma)}</p>
      <div class="row sb h-course-foot"><span class="pill sky">Curso gratis · ${esc(c.cred)}</span><span class="dim small">✓ Revisado en ${esc(C.rev)}</span></div></a>`).join('')}</div>`;
}

function auth() {
  const reg = state.auth === 'registro', f = tpl('tplAuth', { reg, sb, forgot: !!sb && !reg, totalEsc: TOTAL_ESC });
  f.querySelectorAll('.tabs [data-auth]').forEach(b => b.setAttribute('aria-selected', String(b.dataset.auth === state.auth)));
  $('#au_pass', f).autocomplete = reg ? 'new-password' : 'current-password';
  return f;
}

// Avance por plataforma: teoría, escenarios y cuestionarios (el taller de SAP CPI guarda su avance aparte)
function stats() {
  const pr = data().progress, sd = sapSolved(), cnt = (n, f) => Array.from({ length: n }, (_, i) => i).filter(f).length;
  const nextPa = PA.esc.find(([id]) => !pr[`pa:P:${id}`]), nextCc = CC.esc.find(([id]) => !pr[`cc:P:${id}`]), nextApi = API.esc.find(([id]) => !pr[`api:P:${id}`]), nextSap = SAP.esc.find(([id]) => !sd[id]);
  return [
    { name: 'Conexiones y APIs', area: 'Integración y automatización', pf: 'api', esc: API.esc, mark: 'api', tag: 'Curso base', href: API.href, rows: [
      ['Teoría', cnt(API.lessons, i => pr[`api:L${i}`]), API.lessons],
      ['Ejercicios', API.esc.filter(([id]) => pr[`api:P:${id}`]).length, API.esc.length],
      ['Cuestionarios', cnt(API.quizzes, i => pr[`api:Q:c${i + 1}`]), API.quizzes]],
      next: nextApi ? { label: nextApi[1], href: `${API.href}#ejercicio=${nextApi[0]}` } : null },
    { name: 'Power Automate', area: 'Integración y automatización', pf: 'pa', esc: PA.esc, mark: 'pa', tag: 'Cloud flows', href: PA.href, rows: [
      ['Teoría', cnt(PA.lessons, i => pr[`pa:L${i}`]), PA.lessons],
      ['Escenarios', PA.esc.filter(([id]) => pr[`pa:P:${id}`]).length, PA.esc.length],
      ['Cuestionarios', cnt(PA.quizzes, i => pr[`pa:Q:c${i + 1}`]), PA.quizzes]],
      next: nextPa ? { label: nextPa[1], href: `${PA.href}#ejercicio=${nextPa[0]}` } : null },
    { name: 'SAP CPI', area: 'Integración y automatización', pf: 'sap', esc: SAP.esc, mark: 'sap', tag: 'iFlows', href: SAP.href, rows: [
      ['Teoría', cnt(SAP.lessons, i => pr[`sap:L${i}`]), SAP.lessons],
      ['Escenarios', SAP.esc.filter(([id]) => sd[id]).length, SAP.esc.length],
      ['Cuestionarios', cnt(SAP.quizzes, i => sd[`q-c${i + 1}`]), SAP.quizzes]],
      next: nextSap ? { label: nextSap[1], href: `${SAP.taller}#${nextSap[0]}` } : null },
    { name: 'Claude Code', area: 'Desarrollo', pf: 'cc', esc: CC.esc, mark: 'cc', tag: 'Agente de programación', href: CC.href, rows: [
      ['Teoría', cnt(CC.lessons, i => pr[`cc:L${i}`]), CC.lessons],
      ['Escenarios', CC.esc.filter(([id]) => pr[`cc:P:${id}`]).length, CC.esc.length],
      ['Cuestionarios', cnt(CC.quizzes, i => pr[`cc:Q:c${i + 1}`]), CC.quizzes]],
      next: nextCc ? { label: nextCc[1], href: `${CC.href}#ejercicio=${nextCc[0]}` } : null },
    ...NEW.map(p => { const nx = p.esc.find(([id]) => !pr[`${p.id}:P:${id}`]), fin = cnt(p.parts, i => pr[`${p.id}:F:${i}`]); return { name: p.name, area: p.area, pf: p.id, esc: p.esc, mark: p.mark, tag: p.area, href: p.href, rows: [
      ['Teoría', cnt(p.lessons, i => pr[`${p.id}:L${i}`]), p.lessons],
      ['Escenarios', p.esc.filter(([id]) => pr[`${p.id}:P:${id}`]).length, p.esc.length],
      ['Cuestionarios', cnt(p.lessons, i => pr[`${p.id}:Q:c${i + 1}`]), p.lessons],
      ['Proyecto final', fin, p.parts]],
      next: nx ? { label: nx[1], href: `${p.href}#ticket=${nx[0]}` } : fin < p.parts ? { label: 'Proyecto final', href: `${p.href}#final` } : null }; }),
  ].map(p => ({ ...p, done: p.rows.reduce((a, r) => a + r[1], 0), total: p.rows.reduce((a, r) => a + r[2], 0) }));
}
// Recuperar contraseña (view 'olvido') y elegir una nueva (view 'clave': desde el enlace del email o desde Mi avance)
function pass() {
  const ask = state.view === 'olvido';
  return tpl('tplPass', { ask, passErr: state.passMsg || '' });
}
// Mi avance: cada paso guarda la fecha en que se completó (los viejos guardaban true, sin fecha)
const MES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
function when(t) {
  if (typeof t !== 'number' || !t) return '';
  const d = new Date(t), now = new Date(), days = Math.round((new Date(now.toDateString()) - new Date(d.toDateString())) / 864e5);
  if (days <= 0) return 'Hoy';
  if (days === 1) return 'Ayer';
  return `${d.getDate()} ${MES[d.getMonth()]}${d.getFullYear() !== now.getFullYear() ? ' ' + d.getFullYear() : ''}`;
}
// Qué es cada clave del avance: pf:L0 clase, pf:Q:c1 cuestionario, pf:P:id escenario, pf:F:0 parte del proyecto final
function stepLabel(p, rest) {
  let m;
  if ((m = /^L(\d+)$/.exec(rest))) return `Clase ${+m[1] + 1}`;
  if ((m = /^Q:c(\d+)$/.exec(rest))) return `Cuestionario ${m[1]}`;
  if ((m = /^F:(\d+)$/.exec(rest))) return `Proyecto final, parte ${+m[1] + 1}`;
  if ((m = /^P:(.+)$/.exec(rest))) { const e = p.esc.find(([id]) => id === m[1]); return e ? e[1] : null; }
  return null;
}
function activity(p) {
  const pr = data().progress, pre = p.pf + ':';
  return Object.keys(pr).filter(k => k.startsWith(pre) && pr[k])
    .map(k => ({ label: stepLabel(p, k.slice(pre.length)), t: typeof pr[k] === 'number' ? pr[k] : null }))
    .filter(a => a.label).sort((a, b) => (b.t || 0) - (a.t || 0));
}
function dash() {
  const u = me();
  // Plataformas que la persona empezó, agrupadas por área; las áreas y las plataformas van de la última actividad a la primera
  const plats = stats().map(p => { const log = activity(p); return { ...p, last: log[0]?.t || 0 }; })
    .filter(p => p.done > 0).sort((a, b) => b.last - a.last);
  const areas = [];
  for (const p of plats) { let a = areas.find(x => x.area === p.area); if (!a) areas.push(a = { area: p.area, last: p.last, plats: [] }); a.plats.push(p); }
  const f = tpl('tplDash', { user: u, canPass: !!(sb && cloud), firstName: u?.name.split(' ')[0], empty: !areas.length });
  const list = $('.dash-areas', f); if (!list) return f;
  list.append(...areas.map(a => {
    const s = tpl('tplDashArea', { area: a.area, when: a.last ? when(a.last).toLowerCase() : 'antes' });
    $('.dash-boxes', s).append(...a.plats.map(p => {
      const b = tpl('tplDashBox', { ...p, pc: Math.round(p.done / p.total * 100), nextHref: p.next?.href });
      $('.dash-box', b).insertAdjacentHTML('afterbegin', `<span class="mark" data-mark="${p.mark}"></span>`);
      meter($('[data-meter]', b), p.done, p.total);
      const nx = $('.btn', b); if (p.next) nx.setAttribute('aria-label', `Seguir ${p.name}: ${p.next.label}`);
      return b;
    }));
    return s;
  }));
  return f;
}

/* ---------------- Render y eventos ---------------- */
// El taller de iFlows guarda lo resuelto en su propio localStorage: se copia al avance de la cuenta
// (sap:P:<id> para escenarios, sap:Q:c<n> para cuestionarios) para que cuente en otros dispositivos y en el panel.
// Lo resuelto en el taller: lo de este navegador más lo guardado en la cuenta
const sapSolved = () => {
  const sd = { ...sapDone() };
  for (const k of Object.keys(data().progress)) {
    if (k.startsWith('sap:P:')) sd[k.slice(6)] = true; else if (k.startsWith('sap:Q:')) sd['q-' + k.slice(6)] = true;
  }
  return sd;
};
const syncSap = () => {
  const d = sapDone(), pr = data().progress; let changed = false;
  for (const id of Object.keys(d)) {
    if (!d[id] || id === 'libre') continue;
    const k = id.startsWith('q-') ? `sap:Q:${id.slice(2)}` : `sap:P:${id}`;
    if (!pr[k]) { pr[k] = Date.now(); changed = true; }
  }
  if (changed) persist();
};
function render() {
  syncSap();
  renderNav();
  $('.shell').classList.toggle('full', state.view === 'home');
  if ((state.view === 'olvido' || state.view === 'clave') && !sb) state.view = 'auth';
  if (state.view === 'clave' && !cloud && !state.recovery) state.view = 'auth';
  view.replaceChildren({ home, auth, dash, area, olvido: pass, clave: pass }[state.view]());
  state.passMsg = '';
  if (state.view === 'home') { initAreas(); const en = $('[data-enter]'); if (en) setTimeout(() => en.removeAttribute('data-enter'), 2200); /* si la animación no llega a correr, el contenido igual aparece */ }
  if (state.view === 'home' && state.scroll) { const el = document.getElementById(state.scroll); state.scroll = null; if (el) requestAnimationFrame(() => el.scrollIntoView({ block: 'start' })); }
}
document.addEventListener('click', e => {
  const cf = e.target.closest('[data-cursos]'); if (cf) return homeCursos($('#homeCursos'), cf.dataset.cursos);
  const el = e.target.closest('[data-go],[data-auth],[data-act]'); if (!el) return;
  const d = el.dataset;
  if (d.go) return go(d.go);
  if (d.auth) return go('auth', { auth: d.auth });
  switch (d.act) {
    case 'google': sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + location.pathname } }).then(({ error }) => { if (error) toast('No se pudo ingresar con Google: ' + error.message); }); return;
    case 'logout': if (cloud) { clearTimeout(syncT); pushCloud().finally(() => sb.auth.signOut()); cloud = null; } db.session = null; persist(); toast('Sesión cerrada.'); return go('home');
  }
});
document.addEventListener('submit', async e => {
  if (e.target.id !== 'passForm') return;
  e.preventDefault();
  const err = $('#passErr'), ok = $('#passOk'), btn = e.target.querySelector('[type="submit"]');
  err.textContent = ''; ok.textContent = '';
  if (state.view === 'olvido') {
    const email = $('#pw_email').value.trim().toLowerCase();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { err.textContent = 'Escribí un email válido.'; return; }
    btn.disabled = true;
    const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname });
    btn.disabled = false;
    // El mismo mensaje exista o no la cuenta, para no revelar qué emails están registrados
    if (error && !/not found/i.test(error.message)) { err.textContent = /rate|seconds/i.test(error.message) ? 'Pediste varios enlaces seguidos. Esperá un minuto y probá de nuevo.' : error.message; return; }
    ok.textContent = 'Si hay una cuenta con ese email, te llega un enlace en unos minutos. Revisá también el correo no deseado.';
    return;
  }
  const pw = $('#pw_new').value, rp = $('#pw_rep').value;
  if (pw.length < 8) { err.textContent = 'La contraseña tiene que tener al menos 8 caracteres.'; return; }
  if (pw !== rp) { err.textContent = 'Las contraseñas no coinciden.'; return; }
  btn.disabled = true;
  const { error } = await sb.auth.updateUser({ password: pw });
  btn.disabled = false;
  if (error) { err.textContent = /session/i.test(error.message) ? 'El enlace no es válido o venció. Pedí uno nuevo desde «¿Olvidaste tu contraseña?».' : /different|same/i.test(error.message) ? 'La contraseña nueva tiene que ser distinta de la anterior.' : /reauth|recent/i.test(error.message) ? 'Por seguridad, cerrá sesión, volvé a ingresar y cambiala de nuevo.' : error.message; return; }
  state.recovery = false; toast('Contraseña actualizada.'); go('dash');
});
document.addEventListener('submit', async e => {
  if (e.target.id !== 'authForm') return;
  e.preventDefault();
  const err = $('#authErr'), email = $('#au_email').value.trim().toLowerCase(), pass = $('#au_pass').value, reg = state.auth === 'registro';
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { err.textContent = 'Escribí un email válido.'; return; }
  if (pass.length < (reg ? 8 : 6)) { err.textContent = `La contraseña tiene que tener al menos ${reg ? 8 : 6} caracteres.`; return; }
  if (sb) {
    const btn = e.target.querySelector('[type="submit"]'); btn.disabled = true; err.textContent = '';
    try {
      if (reg) {
        const name = $('#au_name').value.trim();
        if (!name) { err.textContent = 'Escribí tu nombre.'; return; }
        const { data: r, error } = await sb.auth.signUp({ email, password: pass, options: { data: { name }, emailRedirectTo: location.origin + location.pathname } });
        if (error) { err.textContent = error.message; return; }
        if (!r.session) { err.textContent = 'Te enviamos un email para confirmar la cuenta. Después de confirmarla, ingresá.'; return; }
        await loadCloud(r.user); toast(`Cuenta creada. Hola, ${name.split(' ')[0]}.`); return go('dash');
      }
      const { data: r, error } = await sb.auth.signInWithPassword({ email, password: pass });
      if (error) { err.textContent = /invalid/i.test(error.message) ? 'El email o la contraseña no son correctos.' : error.message; return; }
      await loadCloud(r.user); toast(`Hola de nuevo, ${cloud.name.split(' ')[0]}.`); return go('dash');
    } finally { btn.disabled = false; }
  }
  if (reg) {
    const name = $('#au_name').value.trim();
    if (!name) { err.textContent = 'Escribí tu nombre.'; return; }
    if (db.users[email]) { err.textContent = 'Ya hay una cuenta con ese email en este navegador. Ingresá.'; return; }
    const salt = uid() + uid();
    db.users[email] = { name, email, salt, hash: await hash(salt + pass), ...clone(db.guest) };
    db.guest = blank(); db.session = email; persist(); toast(`Cuenta creada. Hola, ${name.split(' ')[0]}.`); return go('dash');
  }
  const u = db.users[email];
  if (!u || u.hash !== await hash(u.salt + pass)) { err.textContent = 'El email o la contraseña no coinciden con una cuenta de este navegador.'; return; }
  db.session = email; persist(); toast(`Hola de nuevo, ${u.name.split(' ')[0]}.`); go('dash');
});
// Las otras páginas enlazan a #registro, #ingreso y #avance; #sap es el enlace viejo a SAP CPI
const fromHash = () => {
  const h = location.hash.slice(1);
  if (/(^|&)type=recovery(&|$)/.test(h)) { state.recovery = true; state.view = 'clave'; render(); return; }
  if (/(^|&)error_code=/.test(h)) { state.view = 'olvido'; state.passMsg = 'El enlace venció o ya se usó. Pedí uno nuevo.'; history.replaceState(null, '', location.pathname); render(); return; }
  if (h === 'sap') { location.replace(SAP.href); return; }
  if (h === 'registro' || h === 'ingreso') Object.assign(state, { view: 'auth', auth: h });
  else if (h === 'avance') state.view = 'dash';
  else if (h.startsWith('area=')) Object.assign(state, { view: 'area', area: h.slice(5) });
  else { state.view = 'home'; if (h === 'areas') state.scroll = 'areas'; }
  render();
  if (h !== 'areas') window.scrollTo(0, 0);
};
window.addEventListener('hashchange', fromHash);
fromHash();
if (sb) {
  sb.auth.getSession().then(async ({ data: { session } }) => { if (session) { await loadCloud(session.user); render(); } });
  sb.auth.onAuthStateChange((ev, session) => {
    if (ev === 'PASSWORD_RECOVERY') { state.recovery = true; state.view = 'clave'; }
    if ((ev === 'SIGNED_IN' || ev === 'PASSWORD_RECOVERY') && session && !cloud) loadCloud(session.user).then(render);
    else if (ev === 'PASSWORD_RECOVERY') render();
  });
}
})();
