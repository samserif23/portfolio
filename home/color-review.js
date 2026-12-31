/* Standalone homepage palette review. No changes to the production homepage behavior. */
(() => {
 const options = ['current', 'aubergine', 'marigold', 'green'];
 const titanOptions = [
  ['auto','Auto (review default)'],
  ['original','Original green'],
  ['marigold','Marigold'],
  ['slate-blue','Slate blue'],
  ['aubergine','Muted aubergine'],
  ['ochre','Ochre']
 ];
 const root = document.documentElement;
 const fromUrl = () => {
  const url = new URL(location.href);
  const color = url.searchParams.get('color');
  const titan = url.searchParams.get('titan');
  return {
   color: options.includes(color) ? color : 'current',
   titan: titanOptions.some(([value]) => value === titan) ? titan : 'auto'
  };
 };
 const applyColor = (color) => {
  if (color === 'current') delete root.dataset.homeColor;
  else root.dataset.homeColor = color;
 };
 const applyTitan = (titan) => {
  if (titan === 'auto') delete root.dataset.homeTitan;
  else root.dataset.homeTitan = titan;
 };
 const initial = fromUrl();
 applyColor(initial.color);
 applyTitan(initial.titan);

 const bar = document.createElement('div');
 bar.className = 'home-color-review';
 bar.setAttribute('role', 'group');
 bar.setAttribute('aria-label', 'Homepage color review');

 const introRow = document.createElement('div');
 introRow.className = 'home-color-review-intros';
 introRow.setAttribute('role', 'group');
 introRow.setAttribute('aria-label', 'Intro color');
 const buttons = options.map((color) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = color[0].toUpperCase() + color.slice(1);
  button.setAttribute('aria-pressed', String(color === initial.color));
  button.addEventListener('click', () => selectColor(color));
  introRow.append(button);
  return button;
 });
 bar.append(introRow);

 const titanRow = document.createElement('div');
 titanRow.className = 'home-titan-review';
 const titanLabel = document.createElement('label');
 titanLabel.htmlFor = 'home-titan-color';
 titanLabel.textContent = 'Titan card';
 const titanSelect = document.createElement('select');
 titanSelect.id = 'home-titan-color';
 titanOptions.forEach(([value,label]) => {
  const option = document.createElement('option');
  option.value = value;
  option.textContent = label;
  titanSelect.append(option);
 });
 titanSelect.value = initial.titan;
 titanSelect.addEventListener('change', () => selectTitan(titanSelect.value));
 titanRow.append(titanLabel,titanSelect);
 bar.append(titanRow);
 document.body.append(bar);

 function updateParameter(name,value,defaultValue) {
  const url = new URL(location.href);
  if (value === defaultValue) url.searchParams.delete(name);
  else url.searchParams.set(name,value);
  history.replaceState(history.state, '', url);
 }
 function selectColor(color, updateUrl = true) {
  const {scrollX, scrollY} = window;
  applyColor(color);
  buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(options[i] === color)));
  if (updateUrl) updateParameter('color',color,'current');
  // Resolve layout before restoring the exact offset, and update the timeline.
  window.scrollTo({left:scrollX, top:scrollY, behavior:'instant'});
  window.dispatchEvent(new Event('scroll'));
 }
 function selectTitan(titan, updateUrl = true) {
  applyTitan(titan);
  titanSelect.value = titan;
  if (updateUrl) updateParameter('titan',titan,'auto');
 }
 window.addEventListener('popstate', () => {
  const {color,titan} = fromUrl();
  selectColor(color,false);
  selectTitan(titan,false);
 });
 document.addEventListener('keydown', (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
      event.repeat || event.defaultPrevented ||
      event.target.closest?.('input, textarea, [contenteditable="true"]')) return;
  if (['1','2','3','4'].includes(event.key) && !event.target.closest?.('select')) {
   event.preventDefault();
   selectColor(options[Number(event.key) - 1]);
  } else if (event.key.toLowerCase() === 'h') {
   event.preventDefault();
   bar.hidden = !bar.hidden;
  }
 });
})();
