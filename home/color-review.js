/* Standalone homepage palette review. No changes to the production homepage behavior. */
(() => {
 const options = ['current', 'aubergine', 'marigold', 'green'];
 const root = document.documentElement;
 const fromUrl = () => {
  const color = new URL(location.href).searchParams.get('color');
  return options.includes(color) ? color : 'current';
 };
 const applyColor = (color) => {
  if (color === 'current') delete root.dataset.homeColor;
  else root.dataset.homeColor = color;
 };
 // This deferred script runs before the first rendered homepage frame.
 applyColor(fromUrl());

 const bar = document.createElement('div');
 bar.className = 'home-color-review';
 bar.setAttribute('role', 'group');
 bar.setAttribute('aria-label', 'Homepage color review');
 const buttons = options.map((color) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = color[0].toUpperCase() + color.slice(1);
  button.setAttribute('aria-pressed', String(color === fromUrl()));
  button.addEventListener('click', () => selectColor(color));
  bar.append(button);
  return button;
 });
 document.body.append(bar);

 function selectColor(color, updateUrl = true) {
  const {scrollX, scrollY} = window;
  applyColor(color);
  buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(options[i] === color)));
  if (updateUrl) {
   const url = new URL(location.href);
   if (color === 'current') url.searchParams.delete('color');
   else url.searchParams.set('color', color);
   history.replaceState(history.state, '', url);
  }
  // Resolve layout before restoring the exact offset, and update the timeline.
  window.scrollTo({left:scrollX, top:scrollY, behavior:'instant'});
  window.dispatchEvent(new Event('scroll'));
 }
 window.addEventListener('popstate', () => selectColor(fromUrl(), false));
 document.addEventListener('keydown', (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
      event.repeat || event.defaultPrevented ||
      event.target.closest?.('input, textarea, select, [contenteditable="true"]')) return;
  if (['1','2','3','4'].includes(event.key)) {
   event.preventDefault();
   selectColor(options[Number(event.key) - 1]);
  } else if (event.key.toLowerCase() === 'h') {
   event.preventDefault();
   bar.hidden = !bar.hidden;
  }
 });
})();
