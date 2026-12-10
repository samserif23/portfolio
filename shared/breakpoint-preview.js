// A real nested viewport keeps CSS media queries, vw units and matchMedia in sync.
export function initializeBreakpointPreview(panel) {
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'setting-toggle type-caption';
  toggle.textContent = 'Breakpoint preview';
  toggle.setAttribute('aria-pressed', 'false');
  panel.append(toggle);

  const host = window.frameElement;
  if (host?.dataset.breakpointPreview === 'true') {
    toggle.setAttribute('aria-pressed', 'true');
    toggle.onclick = () => host.closest('dialog').close();
    return;
  }

  const stylesheet = document.createElement('link');
  stylesheet.rel = 'stylesheet';
  stylesheet.href = new URL('./breakpoint-preview.css', import.meta.url).href;
  document.head.append(stylesheet);

  toggle.onclick = () => {
    const dialog = document.createElement('dialog');
    dialog.className = 'breakpoint-preview';
    dialog.setAttribute('aria-label', 'Breakpoint preview');
    dialog.innerHTML = `<div class="bp-toolbar">
      <strong>Breakpoint preview</strong>
      <label>Preset <select aria-label="Viewport preset">
        <option value="390">Phone · 390 px</option><option value="640">Small · 640 px</option>
        <option value="768">Tablet · 768 px</option><option value="1024">Desktop · 1024 px</option>
        <option value="1440" selected>Wide · 1440 px</option><option value="custom">Custom</option>
      </select></label>
      <label>Width <input aria-label="Viewport width" type="number" min="320" max="3840" step="1" value="1440"> px</label>
      <label><input type="checkbox" checked> Fit to screen</label>
      <output aria-live="polite"></output>
      <button type="button">Actual width / Exit</button>
    </div><div class="bp-stage"><div class="bp-frame-space"><iframe title="Portfolio breakpoint preview" data-breakpoint-preview="true"></iframe></div></div>`;
    const select = dialog.querySelector('select');
    const input = dialog.querySelector('input[type=number]');
    const fit = dialog.querySelector('input[type=checkbox]');
    const stage = dialog.querySelector('.bp-stage');
    const space = dialog.querySelector('.bp-frame-space');
    const frame = dialog.querySelector('iframe');
    const output = dialog.querySelector('output');
    // Include both sides of the actual loaded CSS thresholds, including legacy rules.
    const widths = new Set();
    function scan(rules) {
      for (const rule of rules) {
        for (const match of (rule.conditionText || '').matchAll(/(?:min|max)-width\s*:\s*([\d.]+)px/g)) {
          const boundary = Number(match[1]);
          for (const width of [Math.ceil(boundary) - 1, Math.ceil(boundary), Math.floor(boundary) + 1]) {
            if (width >= 320 && width <= 3840) widths.add(width);
          }
        }
        if (rule.cssRules) scan(rule.cssRules);
      }
    }
    for (const sheet of document.styleSheets) {
      try { scan(sheet.cssRules); } catch { /* Cross-origin styles cannot be inspected. */ }
    }
    const group = document.createElement('optgroup');
    group.label = 'CSS breakpoint boundaries';
    for (const width of [...widths].sort((a, b) => a - b)) group.append(new Option(`${width} px`, String(width)));
    select.append(group);

    let width = 1440;
    function resize() {
      const scale = fit.checked ? Math.min(1, stage.clientWidth / width) : 1;
      frame.style.width = `${width}px`;
      frame.style.height = `${stage.clientHeight / scale}px`;
      frame.style.transform = `scale(${scale})`;
      space.style.width = `${width * scale}px`;
      space.style.height = `${stage.clientHeight}px`;
      output.textContent = `${width} CSS px · ${Math.round(scale * 100)}%`;
    }
    select.onchange = () => {
      if (select.value === 'custom') { input.focus(); return; }
      width = Number(select.value); input.value = String(width); resize();
    };
    input.onchange = () => {
      if (!input.checkValidity() || !input.value) { input.value = String(width); return; }
      width = Number(input.value); select.value = 'custom'; resize();
    };
    fit.onchange = resize;
    dialog.querySelector('button').onclick = () => dialog.close();
    const observer = new ResizeObserver(resize);
    dialog.addEventListener('close', () => {
      observer.disconnect(); dialog.remove(); toggle.setAttribute('aria-pressed', 'false');
      (toggle.getClientRects().length ? toggle : panel.closest('.review-settings').querySelector('.settings-trigger')).focus();
    }, {once: true});
    // Keep query parameters and the current anchor; resizing never reloads the frame.
    frame.src = location.href;
    document.body.append(dialog);
    dialog.showModal();
    toggle.setAttribute('aria-pressed', 'true');
    observer.observe(stage);
    resize();
  };
}
