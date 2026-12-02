/* flowDev · página pública de verificación de certificados: certificado/?c=CODIGO */
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const PLAT = {
  btp: ['SAP BTP', 'btp', 'Integración y automatización', 'SAP'], abap: ['ABAP', 'abap', 'Desarrollo', 'SAP'], s4hana: ['SAP S/4HANA', 's4', 'Finanzas y operaciones', 'SAP'],
  knime: ['KNIME', 'knime', 'Datos', 'KNIME AG'], 'power-bi': ['Power BI', 'pbi', 'Datos', 'Microsoft'], successfactors: ['SAP SuccessFactors', 'sf', 'Personas y RRHH', 'SAP'],
  pa: ['Power Automate', 'pa', 'Integración y automatización', 'Microsoft'], sap: ['SAP CPI', 'sap', 'Integración y automatización', 'SAP'], cc: ['Claude Code', 'cc', 'Desarrollo', 'Anthropic'], api: ['Conexiones y APIs', 'api', 'Integración y automatización', 'ningún fabricante'],
};
const SBC = window.FLOWDEV_SUPABASE || {}, sb = SBC.url && SBC.anonKey && window.supabase ? window.supabase.createClient(SBC.url, SBC.anonKey) : null;
const view = $('#view');
let toastT;
const toast = m => { const t = $('#toast'); t.textContent = m; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { t.hidden = true; }, 2800); };
const fmt = d => d.toLocaleDateString('es-AR', { day: 'numeric', month: 'long', year: 'numeric' });

const form = (msg = '', val = '') => `<section class="card verify">
  <p class="eyebrow">Verificar un certificado</p>
  <h1 class="h1">Ingresá el código del certificado</h1>
  <p class="lead dim">Cada certificado de flowDev tiene un código de 8 caracteres, por ejemplo <span class="mono">AB12-CD34</span>. Está en el certificado y en el enlace que compartió su titular.</p>
  <form id="vf" class="row" novalidate><label class="fld"><span>Código</span><input id="vc" value="${esc(val)}" maxlength="9" placeholder="XXXX-XXXX" autocomplete="off" autocapitalize="characters"></label><button class="btn" type="submit">Verificar</button></form>
  ${msg ? `<p class="bad-msg" role="alert">${msg}</p>` : ''}
</section>`;

async function load(code) {
  if (!/^[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(code)) { view.innerHTML = form(code ? 'El código tiene que tener el formato XXXX-XXXX.' : '', code); return; }
  if (!sb) { view.innerHTML = form('La verificación no está disponible en este momento.', code); return; }
  const { data: c, error } = await sb.rpc('verify_certificate', { p_code: code });
  if (error) { view.innerHTML = form('No pudimos consultar el certificado en este momento. Probá de nuevo en unos minutos.', code); return; }
  if (!c) { view.innerHTML = form(`No existe ningún certificado con el código <span class="mono">${esc(code)}</span>. Revisá que esté bien escrito.`, code); return; }
  render(c);
}

// El certificado se dibuja con plantilla.svg (se edita en Affinity: ver flowDev-diseno/certificado/LEEME.md).
// La página solo reemplaza los textos {{NOMBRE}}, {{FECHA}}, etc. y acomoda los que quedan largos.
const TOKEN = /\{\{\s*([A-Z0-9_]+)\s*\}\}/g;
let tplCache = null;
async function drawCert(box, vals) {
  try {
    tplCache = tplCache || fetch('plantilla.svg?v=3').then(r => { if (!r.ok) throw new Error(r.status); return r.text(); });
    const doc = new DOMParser().parseFromString(await tplCache, 'image/svg+xml'), src = doc.documentElement;
    if (src.nodeName !== 'svg') throw new Error('plantilla inválida');
    src.querySelectorAll('script,foreignObject').forEach(n => n.remove());
    const svg = document.importNode(src, true);
    svg.removeAttribute('width'); svg.removeAttribute('height');
    svg.setAttribute('role', 'img'); svg.setAttribute('aria-hidden', 'true');
    box.replaceChildren(svg);
    await document.fonts?.ready;
    const R = svg.getBoundingClientRect(), mid = R.left + R.width / 2;
    for (const el of svg.querySelectorAll('text')) {
      if (!TOKEN.test(el.textContent)) continue;
      TOKEN.lastIndex = 0;
      const before = el.getBoundingClientRect(), b0 = el.getBBox();
      // Centrado: con text-anchor="middle" o, si Affinity lo exportó sin eso, cuando el texto está justo en el medio de la hoja
      const centered = getComputedStyle(el).textAnchor === 'middle' || Math.abs(before.left + before.width / 2 - mid) < R.width * 0.006;
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      for (let n = walker.nextNode(); n; n = walker.nextNode()) n.nodeValue = n.nodeValue.replace(TOKEN, (_, k) => vals[k] ?? '');
      const after = el.getBoundingClientRect(), b1 = el.getBBox();
      if (!after.width) continue;
      const k = b1.width / after.width; // píxeles de pantalla → unidades del texto
      const extra = [];
      if (centered) extra.push(`translate(${((before.left + before.width / 2) - (after.left + after.width / 2)) * k} 0)`);
      const room = centered ? R.width * 0.9 : (R.right - R.width * 0.05) - after.left;
      if (after.width > room) {
        const s = room / after.width, cx = centered ? b0.x + b0.width / 2 : b1.x, cy = b1.y + b1.height / 2;
        extra.push(`translate(${cx} ${cy}) scale(${s}) translate(${-cx} ${-cy})`);
      }
      if (extra.length) el.setAttribute('transform', `${el.getAttribute('transform') || ''} ${extra.join(' ')}`.trim());
    }
  } catch (e) {
    box.innerHTML = `<p class="bad-msg">No se pudo dibujar el certificado. Los datos de la derecha siguen siendo válidos.</p>`;
  }
}

// certificado/?ejemplo: la plantilla con datos inventados, para revisar el diseño sin un certificado real
const EJEMPLO = { code: 'AB12-CD34', full_name: 'Lucía Fernández', platform: 's4hana', issued_at: new Date().toISOString(),
  title: 'Proyecto final de SAP S/4HANA: proceso de compras completo (Procure to Pay)', summary: ['Pedido de compra', 'Entrada de mercancías', 'Factura del proveedor'] };
function render(c, demo = false) {
  const [pname, mark, area, vendor] = PLAT[c.platform] || [c.platform, '', '', 'ningún fabricante'];
  const d = new Date(c.issued_at), url = `${location.origin}/certificado/?c=${c.code}`;
  const li = `https://www.linkedin.com/profile/add?startTask=CERTIFICATION_NAME&name=${encodeURIComponent(c.title + ' (simulador flowDev)')}&organizationName=flowDev&issueYear=${d.getFullYear()}&issueMonth=${d.getMonth() + 1}&certUrl=${encodeURIComponent(url)}&certId=${c.code}`;
  const parts = Array.isArray(c.summary) ? c.summary : [];
  const work = Array.isArray(c.solution?.parts) ? c.solution.parts : [];
  document.title = `Certificado ${c.code} · ${c.full_name} · flowDev`;
  view.innerHTML = `
  ${demo ? '<section class="ok-bar no-print"><span class="okdot">!</span><div><b>Vista de ejemplo</b><span>Así se ve la plantilla con datos inventados. No es un certificado real.</span></div><a class="btn line sm" href="./">Verificar un certificado</a></section>' : `<section class="ok-bar no-print"><span class="okdot">✓</span><div><b>Certificado válido</b><span>Emitido por flowDev a ${esc(c.full_name)} el ${d.toLocaleDateString('es-AR')}.</span></div><span class="mono">${esc(c.code)}</span><a class="btn line sm" href="./">Verificar otro</a></section>`}
  <div class="cert-wrap">
    <article class="cert" aria-label="Certificado de ${esc(c.full_name)}: ${esc(c.title)}"><p class="dim cert-wait">Cargando el certificado…</p></article>
    <aside class="card side no-print">
      <h2 class="h2">Detalle</h2>
      <dl class="meta"><dt>Titular</dt><dd>${esc(c.full_name)}</dd><dt>Plataforma</dt><dd>${esc(pname)} (simulador)</dd><dt>Emitido</dt><dd>${d.toLocaleDateString('es-AR')}</dd><dt>Código</dt><dd class="mono">${esc(c.code)}</dd><dt>Estado</dt><dd><b>${demo ? 'Ejemplo' : 'Válido'}</b></dd></dl>
      ${demo ? '' : `<a class="btn sky big" href="${li}" target="_blank" rel="noopener">Agregar a LinkedIn</a>`}
      <button type="button" class="btn big" data-act="print">Descargar PDF</button>
      <button type="button" class="btn line big" data-act="copy" data-url="${esc(url)}">Copiar enlace</button>
      <div class="tip"><b>Importante</b><p>Acredita el trabajo hecho en flowDev. No es una certificación oficial de ${esc(vendor)} ni de otro fabricante.</p></div>
    </aside>
  </div>
  ${work.length ? `<section class="card no-print work"><h2 class="h2">Trabajo entregado</h2><p class="dim">Lo que la persona resolvió en cada parte, tal como lo entregó en el simulador.</p>
    ${work.map((p, i) => `<details${i === 0 ? ' open' : ''}><summary><span class="rn">Parte ${i + 1}</span><b>${esc(p.title)}</b></summary><pre>${esc((p.work || []).join('\n'))}</pre></details>`).join('')}</section>` : ''}`;
  const vals = { NOMBRE: c.full_name, TITULO: c.title, PLATAFORMA: pname, AREA: area, FECHA: fmt(d), CODIGO: c.code, URL: `${location.host}/certificado/?c=${c.code}`, FABRICANTE: vendor };
  parts.forEach((p, i) => { vals[`PARTE${i + 1}`] = p; });
  drawCert($('.cert', view), vals);
}

document.addEventListener('submit', e => { if (e.target.id !== 'vf') return; e.preventDefault(); const c = $('#vc').value.trim().toUpperCase().replace(/^([A-Z0-9]{4})([A-Z0-9]{4})$/, '$1-$2'); history.replaceState(null, '', '?c=' + c); load(c); });
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  if (b.dataset.act === 'print') window.print();
  if (b.dataset.act === 'copy') navigator.clipboard?.writeText(b.dataset.url).then(() => toast('Enlace copiado.'));
});
const QS = new URLSearchParams(location.search);
if (QS.has('ejemplo')) render(EJEMPLO, true); else load((QS.get('c') || '').trim().toUpperCase());
})();
