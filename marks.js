/* Marcas de cada simulador de flowDev (diseños propios, no son los logos de las marcas), con los colores del diseño:
   azul SAP, violeta Power Automate, terracota Claude Code, amarillo KNIME y Power BI.
   Cualquier elemento con data-mark="api|sap|pa|cc" recibe su marca, también si se agrega después. */
(() => {
  const g = (bg, fg, body, border = '') => `<svg viewBox="0 0 48 48" aria-hidden="true" focusable="false"><rect x="1" y="1" width="46" height="46" rx="13" fill="${bg}"${border ? ` stroke="${border}" stroke-width="2"` : ''}/><g fill="none" stroke="${fg}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`;
  const MARKS = {
    // Conexiones: dos sistemas que intercambian pedidos y respuestas
    // Conexiones y APIs: dos sistemas que se mandan un pedido y una respuesta (el mismo dibujo que assets/logos/conexiones.svg)
    api: ['Conexiones y APIs', '<svg viewBox="0 0 48 48" aria-hidden="true" focusable="false"><rect x="1" y="1" width="46" height="46" rx="13" fill="#FFFFFF" stroke="#E2E2DD" stroke-width="2"/><g transform="translate(6.72 6.72) scale(.72)"><rect x="3" y="12" width="13" height="24" rx="4" fill="#111110"/><rect x="32" y="12" width="13" height="24" rx="4" fill="#7FA4C0"/><g fill="none" stroke="#111110" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 19h8.5M25 15.5l3.5 3.5-3.5 3.5"/><path d="M28 29h-8.5M23 25.5L19.5 29l3.5 3.5"/></g></g></svg>'],
    // SAP CPI: un iFlow en notación BPMN (inicio, paso y fin)
    sap: ['SAP CPI', g('#0070F2', '#FFFFFF', '<circle cx="10.5" cy="24" r="4"/><rect x="18" y="18" width="12" height="12" rx="3"/><circle cx="37.5" cy="24" r="4" stroke-width="3.6"/><path d="M14.5 24H18M30 24h3.5"/>')],
    // Power Automate: un cloud flow, trigger y acciones en columna
    pa: ['Power Automate', g('#8366FF', '#FFFFFF', '<rect x="13" y="8" width="22" height="8" rx="3"/><rect x="13" y="20" width="22" height="8" rx="3"/><rect x="13" y="32" width="22" height="8" rx="3"/><path d="M24 16v4M24 28v4"/>')],
    // Claude Code: la terminal y las etapas del agente
    cc: ['Claude Code', g('#D97757', '#FFFFFF', '<path d="M12 16l7 6-7 6M23 30h13"/><path d="M28 14h8M31 19h5" stroke-width="2"/>')],
    // SAP BTP: una nube con servicios conectados
    btp: ['SAP BTP', g('#0070F2', '#FFFFFF', '<path d="M15 31h18a6 6 0 000-12 8.5 8.5 0 00-16.4-1.8A6.5 6.5 0 0015 31z"/><circle cx="19" cy="37" r="2"/><circle cx="29" cy="37" r="2"/><path d="M19 31v4M29 31v4"/>')],
    // ABAP: llaves de código
    abap: ['ABAP', g('#0070F2', '#FFFFFF', '<path d="M19 13c-3 0-4 1.5-4 4v3c0 2-1 3.5-3 4 2 .5 3 2 3 4v3c0 2.5 1 4 4 4M29 13c3 0 4 1.5 4 4v3c0 2 1 3.5 3 4-2 .5-3 2-3 4v3c0 2.5-1 4-4 4"/><path d="M21.5 24h5"/>')],
    // S/4HANA: un documento contable con filas
    s4: ['S/4HANA', g('#0070F2', '#FFFFFF', '<rect x="13" y="10" width="22" height="28" rx="3"/><path d="M18 17h12M18 22.5h12M18 28h7"/><path d="M28 31l2.5 2.5L35 29"/>')],
    // KNIME: nodos conectados en un workflow
    knime: ['KNIME', g('#FDD800', '#111110', '<rect x="8" y="20" width="9" height="9" rx="2"/><rect x="31" y="11" width="9" height="9" rx="2"/><rect x="31" y="29" width="9" height="9" rx="2"/><path d="M17 24.5h5l4-9h5M22 24.5l4 9h5"/>')],
    // Power BI: barras de un tablero
    pbi: ['Power BI', g('#F2C811', '#111110', '<path d="M14 37V27M21 37V19M28 37V23M35 37V12"/><path d="M11 37h27"/>')],
    // SuccessFactors: una persona y su legajo
    sf: ['SuccessFactors', g('#0070F2', '#FFFFFF', '<circle cx="19" cy="19" r="5"/><path d="M10 35c1-5 4.5-7.5 9-7.5s8 2.5 9 7.5"/><path d="M31 16h8M31 21h8M33 26h6"/>')],
  };
  const css = document.createElement('style');
  css.textContent = '.mark{display:inline-flex;flex:none;width:var(--mark,44px);height:var(--mark,44px);vertical-align:middle}.mark svg{width:100%;height:100%;display:block}.mark-row{display:flex;align-items:center;gap:12px}.mark.sm{--mark:30px}.mark.lg{--mark:64px}.lc-card .mark,.dash-card .mark{--mark:52px}';
  document.head.appendChild(css);
  const fill = root => root.querySelectorAll('[data-mark]').forEach(el => { const m = MARKS[el.dataset.mark]; if (m && el.dataset.markDone !== el.dataset.mark) { el.innerHTML = m[1]; el.dataset.markDone = el.dataset.mark; if (!el.hasAttribute('aria-hidden')) el.setAttribute('aria-hidden', 'true'); } });
  window.flowMark = (k, cls = '') => `<span class="mark ${cls}" data-mark="${k}">${MARKS[k] ? MARKS[k][1] : ''}</span>`;
  const start = () => { fill(document); new MutationObserver(() => fill(document)).observe(document.body, { childList: true, subtree: true }); };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', start) : start();
})();

// Créditos de fotos: una sola línea en el pie con las fotos de Unsplash que muestra la página (nunca leyendas bajo las imágenes)
(() => {
  const run = () => {
    const foot = document.querySelector('.foot'); if (!foot) return;
    const imgs = [...document.querySelectorAll('img[src*="images.unsplash.com"]')];
    let p = foot.querySelector('.foot-credit');
    if (!imgs.length) { p?.remove(); return; }
    const by = [...new Set(imgs.map(i => i.dataset.by).filter(Boolean))];
    const txt = `Fotos: Unsplash${by.length ? ` (${by.join(', ')})` : ''}.`;
    if (!p) { p = document.createElement('p'); p.className = 'foot-credit'; foot.append(p); }
    if (p.textContent !== txt) p.textContent = txt;
  };
  const start = () => { run(); let t; new MutationObserver(() => { clearTimeout(t); t = setTimeout(run, 120); }).observe(document.body, { childList: true, subtree: true }); };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', start) : start();
})();
