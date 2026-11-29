/* flowDev · portada compartida de todas las plataformas (las de tickets y los talleres SAP CPI, Power Automate,
   Claude Code y Conexiones). Misma distribución en todas: cabecera con foto, números y un recorrido en tres etapas:
   1 · Teoría (clases + cuestionarios) → 2 · Escenarios de prueba (tickets) → 3 · Proyecto final. */
(() => {
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ic = { check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 017 0v2.5"/>', arrow: '<path d="M5 12h13M13 6l6 6-6 6"/>', quiz: '<circle cx="12" cy="12" r="8.5"/><path d="M9.5 9.5a2.5 2.5 0 114 2c-.9.6-1.5 1.1-1.5 2.2M12 16.8v.2"/>', book: '<path d="M5 4.5h9a3 3 0 013 3V20H8a3 3 0 01-3-3z"/><path d="M8 20a3 3 0 010-6h9"/>' };
const svg = k => `<svg viewBox="0 0 24 24" class="pt-ic" aria-hidden="true">${ic[k]}</svg>`;
const photoUrl = (id, w = 1400) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`;

// Datos de portada de los talleres que no usan el motor de tickets
const LEGACY = {
  api: { area: 'Integración y automatización', roles: ['Analista de integración', 'Soporte de aplicaciones', 'Desarrollador/a jr.'], photo: ['1695668548342-c0c1ad479aee', 'Bastidor de servidores en una sala de servidores'], base: 1100,
    ctx: 'Antes de integrar sistemas con SAP CPI, Power Automate o un agente, hay que entender cómo se hablan: qué pide cada API, en qué formato y con qué credenciales. Es la base de cualquier puesto de integración o soporte.' },
  pa: { area: 'Integración y automatización', roles: ['Analista de automatización', 'Power Platform jr.', 'Soporte de aplicaciones'], photo: ['1602016736566-7ed6a58894bd', 'Persona trabajando con una notebook en la oficina'], base: 1200,
    ctx: 'Power Automate es la herramienta de automatización de Microsoft 365: aprobaciones, avisos en Teams, planillas que se actualizan solas. Muchas empresas buscan perfiles que la manejen para sacar tareas repetitivas de encima.' },
  cc: { area: 'Desarrollo', roles: ['Desarrollador/a jr.', 'Soporte técnico', 'Analista funcional técnico'], photo: ['1542831371-29b0f74f9713', 'Pantalla con líneas de código'], base: 1300,
    ctx: 'Los equipos de desarrollo ya trabajan con agentes de programación. Saber pedirle bien las cosas, darle contexto y revisar lo que hace es una habilidad que se pide cada vez más en entrevistas técnicas.' },
  sap: { area: 'Integración y automatización', roles: ['Consultor/a SAP CPI jr.', 'Analista de integración', 'Soporte SAP'], photo: ['1522071820081-009f0129c71c', 'Equipo trabajando con notebooks en una mesa'], base: 1400,
    ctx: 'SAP Cloud Integration conecta el ERP de la empresa con la tienda web, los proveedores y los bancos. Los consultores de integración son de los perfiles SAP más buscados y el iFlow es su herramienta de todos los días.' },
};

const STEPS = [['teoria', '1', 'Teoría', 'Clases cortas y ejercicios teóricos'], ['escenarios', '2', 'Escenarios de prueba', 'Tickets de Distribuidora Andina'], ['final', '3', 'Proyecto final', 'Desafío de negocio y certificado']];

function page(c) {
  const step = STEPS.find(s => s[0] === c.step) ? c.step : 'teoria';
  return `<section class="pt-hero">
    <div class="pt-hero-txt">
      <p class="pt-eyebrow">${c.mark ? `<span class="mark sm" data-mark="${esc(c.mark)}"></span>` : ''}${esc(c.area)}</p>
      <h1 class="pt-title">${esc(c.name)}</h1>
      <p class="pt-lead">${c.blurb}</p>
      <div class="pt-roles">${(c.roles || []).map(r => `<span class="pt-pill">${esc(r)}</span>`).join('')}</div>
      <div class="pt-stats">${c.stats.map(([b, l]) => `<div><b>${esc(b)}</b><span>${esc(l)}</span></div>`).join('')}</div>
      <div class="pt-prog"><div class="pt-meter"><span style="width:${c.pct}%"></span></div><span>${c.pct}% completado</span></div>
      <div class="pt-cta">${c.cta || ''}</div>
    </div>
    ${c.photo ? `<figure class="pt-photo"><img src="${esc(c.photo[0].startsWith('http') ? c.photo[0] : photoUrl(c.photo[0]))}" alt="${esc(c.photo[1])}" fetchpriority="high" decoding="async"></figure>` : ''}
  </section>
  <section class="pt-card" id="contenido">
    <ol class="pt-steps" role="tablist" aria-label="Recorrido">${STEPS.map(([k, n, l, s]) => `<li><button type="button" role="tab" data-tab="${k}" aria-selected="${k === step}"><span class="pt-n">${n}</span><span><b>${l}</b><small>${s}</small></span></button></li>`).join('')}</ol>
    <div class="pt-body">${c.body}</div>
  </section>
  ${c.ctx ? `<section class="pt-card pt-dark"><p class="pt-eyebrow">Para qué se usa en una empresa</p><p class="pt-lead">${c.ctx}</p></section>` : ''}`;
}
// Fila de la teoría: la clase y su cuestionario juntos (ejercicio teórico)
function lesson({ n, title, sub, read, quizOk, locked, lessonAttrs, quizAttrs, inner }) {
  if (locked) return `<button type="button" class="pt-row locked" data-auth="registro"><span class="pt-rn">${esc(n)}</span><span class="pt-grow"><b>${esc(title)}</b><small>Creá una cuenta gratis para ver esta clase y su cuestionario.</small></span><span class="pt-st">${svg('lock')}</span></button>`;
  const marks = `<span class="pt-tags"><span class="pt-tag${read ? ' ok' : ''}">${read ? svg('check') : ''}Clase</span><span class="pt-tag${quizOk ? ' ok' : ''}">${quizOk ? svg('check') : ''}Cuestionario</span></span>`;
  if (inner !== undefined) return `<details class="pt-row pt-det${read && quizOk ? ' done' : ''}"><summary><span class="pt-rn">${esc(n)}</span><span class="pt-grow"><b>${esc(title)}</b><small>${esc(sub)}</small></span>${marks}</summary><div class="pt-inner">${inner}</div></details>`;
  return `<div class="pt-row${read && quizOk ? ' done' : ''}"><span class="pt-rn">${esc(n)}</span><span class="pt-grow"><b>${esc(title)}</b><small>${esc(sub)}</small></span>${marks}
    <span class="pt-acts"><button type="button" class="pt-btn" ${lessonAttrs}>${svg('book')}Clase</button><button type="button" class="pt-btn" ${quizAttrs}>${svg('quiz')}Cuestionario</button></span></div>`;
}
// Vista de una clase de los módulos con taller propio (igual a la de plataforma/motor.js): volver, título, texto y acciones
function reader({ name, i, total, title, html, read, quiz, next, nextLocked }) {
  return `<section class="pt-card pt-lesson">
    <button type="button" class="pt-back" data-lesson="">← Teoría de ${esc(name)}</button>
    <p class="pt-kicker">Clase ${i + 1} de ${total}</p><h1 class="pt-h1">${esc(title)}</h1>
    <div class="pt-inner pt-prose">${html}</div>
    <div class="pt-acts"><button type="button" class="btn" data-act="read" data-i="${i}">${read ? 'Leída ✓' : 'Marcar como leída'}</button>${quiz || ''}
    ${next ? (nextLocked ? `<button type="button" class="btn line" data-auth="registro">Siguiente clase (con cuenta)</button>` : `<button type="button" class="btn line" data-lesson="${i + 1}">Siguiente: ${esc(next)}</button>`) : ''}</div>
  </section>`;
}
// Fila de un escenario de prueba (ticket)
const ticket = ({ num, title, sub, pill, done, attrs, href }) => {
  const inside = `<span class="pt-rn">#${esc(num)}</span><span class="pt-grow"><b>${esc(title)}</b><small>${esc(sub)}</small></span>${pill ? `<span class="pt-pill">${esc(pill)}</span>` : ''}<span class="pt-st">${done ? svg('check') : svg('arrow')}</span>`;
  return href ? `<a class="pt-row${done ? ' done' : ''}" href="${esc(href)}">${inside}</a>` : `<button type="button" class="pt-row${done ? ' done' : ''}" ${attrs}>${inside}</button>`;
};
function final({ company = 'Distribuidora Andina', title, brief, parts = [], open, left, total, action = '', note = '', soon }) {
  return `<div class="pt-final">
    <div class="pt-final-head"><div><p class="pt-eyebrow">Proyecto final · ${esc(company)}</p><h2 class="pt-h2">${esc(title)}</h2><p class="pt-lead">${brief}</p>
      <p class="pt-dim">${soon ? 'En preparación: mientras tanto, resolvé los escenarios de prueba.' : open ? '' : `Para desbloquearlo: resolvé los ${total} escenarios de prueba (te faltan ${left}).`}</p></div>
      ${soon ? '<span class="pt-pill">Próximamente</span>' : open ? action : `<span class="pt-pill">${svg('lock')} Bloqueado</span>`}</div>
    ${parts.length ? `<ol class="pt-parts">${parts.map((p, i) => `<li class="${p.done ? 'done' : ''}"><span class="pt-rn">Parte ${i + 1}</span><b>${esc(p.title)}</b>${p.structure ? `<small>Pista de estructura: ${esc(p.structure)}</small>` : ''}</li>`).join('')}</ol>` : ''}
    <p class="pt-note">${note || 'Al aprobar el proyecto final recibís un <b>certificado de cumplimiento</b> con código verificable. Acredita la práctica en flowDev; no es una certificación oficial.'}</p>
  </div>`;
}
const note = html => `<p class="pt-note">${html}</p>`;
window.FD_PORTADA = { page, lesson, reader, ticket, final, note, LEGACY, esc, photoUrl,
  // Los talleres viejos guardan la pestaña con otros nombres
  stepOf: tab => ({ lecciones: 'teoria', quiz: 'teoria', proyectos: 'escenarios', libre: 'escenarios' }[tab] || tab),
  cleanTitle: t => String(t).replace(/^Ejercicio_\d+:\s*/, '') };
})();
