import {PortfolioNavigation, ContactFooter, initializeCaseNavigation, initializePatternReveal} from '../shared/case-study-blocks.js?v=launchqa2';
import {pieces, kinds, subjects} from './pieces.js?v=5';

const byId = new Map(pieces.map(piece => [piece.id, piece]));
const state = {kind: null, subject: null, x: 0, y: 0};

/* Page */
const header = `<header class="home-wrap" id="top"><div class="home-header">
<a class="home-wordmark" href="../home/"><img src="../assets/profile-picture.webp" alt="" width="32" height="32"><span>Samuel Bendriem</span></a>
<button class="mobile-menu-trigger type-caption" type="button" aria-haspopup="dialog" aria-expanded="false" aria-controls="mobile-menu">Menu</button>
${PortfolioNavigation({current: 'type-and-image'})}
</div></header>`;

// A filter only shows once at least one piece uses it.
const chips = (list, group, label) => `<div class="ix-filters" role="group" aria-label="${label}">${list
  .filter(([key]) => pieces.some(piece => piece[group === 'kind' ? 'kinds' : 'subjects'].includes(key)))
  .map(([key, name]) => `<button type="button" class="ix-filter ix-filter--${group}" data-group="${group}" data-key="${key}" aria-pressed="false">${name}</button>`).join('')}</div>`;

const tiles = pieces
  .flatMap(piece => piece.tiles.map(([x, y, w, image = 0]) => ({piece, image, x, y, w, ratio: piece.images[image].h / piece.images[image].w})))
  .sort((a, b) => a.y - b.y || a.x - b.x);

const tileMarkup = ({piece, image}, i, copy) => {
  const extra = piece.images.length - 1;
  const item = piece.images[image];
  const label = piece.tiles.length > 1 ? `${piece.title} — ${item.caption || item.alt}`
    : piece.client && !piece.title.includes(piece.client) ? `${piece.title}, ${piece.client}` : piece.title;
  const contents = `<img src="${item.small}" alt="" draggable="false" decoding="async"${copy || i > 11 ? ' loading="lazy"' : ''}>${extra > 0 ? `<span class="ix-badge" aria-hidden="true">+${extra}</span>` : ''}`;
  // Repeats share the click handler, but must never become a dialog's focus return target.
  if (copy) return `<span class="ix-tile" data-tile="${i}">${contents}</span>`;
  return `<a class="ix-tile" data-tile="${i}" href="#${piece.id}" draggable="false" aria-label="${label}${extra ? `, +${extra} more` : ''}">${contents}</a>`;
};

document.querySelector('#app').innerHTML = `${header}<main>
<section class="home-wrap ix-intro"><h1 class="home-section-title">Type and Image</h1><p>Web and editorial design, plus experiments in layout and typography.</p>
${chips(kinds, 'kind', 'Kind of work')}${chips(subjects, 'subject', 'Subject')}</section>
<p class="ix-status" role="status"></p>
<section class="ix-field" id="pieces" tabindex="-1" aria-label="Pieces"><div class="ix-pan"><div class="ix-copies" aria-hidden="true"></div><div class="ix-main">${tiles.map((tile, i) => tileMarkup(tile, i)).join('')}</div></div>
<span class="ix-hint" aria-hidden="true">Drag to explore</span>
<div class="ix-empty" hidden><p>Nothing here yet.</p><button type="button" class="ix-filter">Clear filters</button></div></section>
</main>${ContactFooter({project: 'home'})}
<dialog class="ix-view" aria-labelledby="ix-view-title"><div class="ix-view-in">
<div class="ix-view-bar"><span class="ix-view-count" aria-live="polite"></span><button type="button" class="ix-view-close">Close <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M2 2l10 10M12 2L2 12"/></svg></button></div>
<div class="ix-view-media"><div class="ix-view-stage"><img alt=""><video muted loop playsinline controls preload="metadata" hidden></video></div>
<div class="ix-view-controls"><div class="ix-view-row"><p class="ix-view-caption"></p><div class="ix-view-arrows">
<button type="button" data-step="-1" aria-label="Previous image"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M16 10H4m5-5-5 5 5 5"/></svg></button>
<button type="button" data-step="1" aria-label="Next image"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10h12m-5-5 5 5-5 5"/></svg></button>
</div></div><div class="ix-view-thumbs"></div></div></div>
<div class="ix-view-text"><h2 id="ix-view-title"></h2></div>
</div></dialog>`;

document.querySelector('#contact').classList.add('home-footer');
document.querySelector('.footer-projects')?.remove();
// LinkedIn sits beside Copy, as on the homepage.
const footerLinkedIn = document.querySelector('.home-footer .footer-social-link');
if (footerLinkedIn) document.querySelector('.home-footer .footer-email-row')?.append(footerLinkedIn);
initializeCaseNavigation({headerSelector: '.home-header', nameSelector: '.home-wordmark', hideOnScroll: false});
initializePatternReveal();
const copyButton = document.querySelector('.copy-email');
copyButton?.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText('hello@sam-serif.com'); copyButton.textContent = 'Copied'; setTimeout(() => { copyButton.textContent = 'Copy'; }, 1800); }
  catch { copyButton.textContent = 'Use email link'; }
});

/* Layout: the hand-placed scatter on desktop, loose columns when filtered or on smaller screens. */
const field = document.querySelector('.ix-field');
const pan = field.querySelector('.ix-pan');
const main = field.querySelector('.ix-main');
const copies = field.querySelector('.ix-copies');
const hint = field.querySelector('.ix-hint');
const empty = field.querySelector('.ix-empty');
const status = document.querySelector('.ix-status');
const intro = document.querySelector('.ix-intro');
const nodes = [...main.children];
const DESIGN = {width: 1352, period: 1440, height: 2060, hint: 594};
let grid = null; // {px, py}: how far the scatter runs before it repeats. Null when dragging is off.

const matches = ({piece}) => (!state.kind || piece.kinds.includes(state.kind)) && (!state.subject || piece.subjects.includes(state.subject));

function setBox(node, x, y, w, h) {
  node.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${h}px`;
}

// Fewer pieces, larger pieces. Each one drops into the shortest column, nudged so it still reads as scattered.
function columns(list, width) {
  const n = list.length, phone = width < 600;
  const count = phone ? (n < 3 ? 1 : 2) : width < 950 ? (n < 3 ? 2 : 3) : n < 3 ? 2 : n < 10 ? 3 : 4;
  const gutter = phone ? 16 : count === 4 ? 36 : width < 950 ? 28 : 48;
  const column = (width - gutter * (count - 1)) / count;
  const ends = [0, 72, 24, 96].slice(0, count).map(end => phone ? end / 2 : end);
  const nudge = [0, .7, 1, .3, .9, .5], gaps = [64, 88, 72, 100, 80], scale = [1, .9, .96, .86, .94];
  list.forEach((i, order) => {
    const {ratio} = tiles[i];
    const w = phone ? column : Math.round(column * scale[order % 5] * (ratio > 1 ? .86 : 1));
    const h = Math.round(w * ratio);
    const lane = order < count ? order : ends.indexOf(Math.min(...ends));
    setBox(nodes[i], Math.round(lane * (column + gutter) + (column - w) * nudge[order % 6]), ends[lane], w, h);
    ends[lane] += h + (phone ? 24 : gaps[order % 5]);
  });
  return Math.max(...ends);
}

function layout() {
  const style = getComputedStyle(intro);
  const width = intro.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
  const left = intro.getBoundingClientRect().left + parseFloat(style.paddingLeft);
  const filtered = !!(state.kind || state.subject);
  const shown = tiles.map((tile, i) => i).filter(i => matches(tiles[i]));
  const draggable = !filtered && width >= 900;
  nodes.forEach((node, i) => node.classList.toggle('is-out', !shown.includes(i)));
  pan.style.left = left + 'px';
  field.classList.toggle('is-draggable', draggable);
  empty.hidden = shown.length > 0;
  empty.style.left = left + 'px';
  state.x = state.y = 0;
  if (draggable) {
    const s = width / DESIGN.width;
    grid = {px: DESIGN.period * s, py: DESIGN.height * s};
    nodes.forEach((node, i) => { const {x, y, w, ratio} = tiles[i]; setBox(node, x * s, y * s, w * s, w * s * ratio); });
    hint.style.top = DESIGN.hint * s + 'px';
    field.style.height = grid.py + 'px';
    // Enough repeats to cover the window however far it's dragged.
    const from = -Math.ceil(left / grid.px), to = Math.ceil((field.clientWidth - left + grid.px) / grid.px) - 1;
    copies.innerHTML = '';
    for (let col = from; col <= to; col++) for (const row of [0, 1]) {
      if (!col && !row) continue;
      const copy = document.createElement('div');
      copy.className = 'ix-copy';
      copy.style.cssText = `left:${col * grid.px}px;top:${row * grid.py}px`;
      copy.innerHTML = tiles.map((tile, i) => tileMarkup(tile, i, true)).join('');
      [...copy.children].forEach((node, i) => { node.style.cssText = nodes[i].style.cssText; });
      copies.append(copy);
    }
  } else {
    grid = null;
    copies.innerHTML = '';
    const bottom = shown.length ? columns(shown, width) : 260;
    field.style.height = bottom + 'px';
  }
  movePan();
}

const wrap = (value, period) => ((value % period) + period) % period;
function movePan() {
  // Kept between -period and 0, so the repeats to the right and below always fill the window.
  const x = grid ? wrap(state.x, grid.px) : 0, y = grid ? wrap(state.y, grid.py) : 0;
  pan.style.transform = grid ? `translate(${x ? x - grid.px : 0}px,${y ? y - grid.py : 0}px)` : '';
}

function layoutWithoutMotion() {
  field.classList.add('is-still');
  layout();
  void field.offsetHeight;
  field.classList.remove('is-still');
}
layoutWithoutMotion();
let lastWidth = document.documentElement.clientWidth;
new ResizeObserver(() => {
  const width = document.documentElement.clientWidth;
  if (width === lastWidth) return;
  lastWidth = width;
  layoutWithoutMotion();
}).observe(document.documentElement);

/* Filters */
function setFilter(group, key) {
  state[group] = state[group] === key ? null : key;
  applyFilters();
}
function applyFilters() {
  document.querySelectorAll('.ix-filter[data-key]').forEach(button => button.setAttribute('aria-pressed', String(state[button.dataset.group] === button.dataset.key)));
  layout();
  const n = nodes.filter(node => !node.classList.contains('is-out')).length;
  status.textContent = state.kind || state.subject ? `${n} ${n === 1 ? 'image' : 'images'} shown` : 'Showing everything';
}
document.querySelectorAll('.ix-filter[data-key]').forEach(button => button.addEventListener('click', () => setFilter(button.dataset.group, button.dataset.key)));
empty.querySelector('button').addEventListener('click', () => {
  state.kind = state.subject = null;
  applyFilters();
  document.querySelector('.ix-filter[data-key]').focus();
});

/* Drag. A movement of 5px or less is still a click. Touch drags sideways only, so the page can scroll. */
let drag = null, dragged = false;
field.addEventListener('pointerdown', event => {
  dragged = false;
  if (!grid || event.button) return;
  drag = {id: event.pointerId, x: event.clientX, y: event.clientY, fromX: state.x, fromY: state.y};
});
field.addEventListener('pointermove', event => {
  if (!drag || event.pointerId !== drag.id) return;
  const dx = event.clientX - drag.x, dy = event.pointerType === 'touch' ? 0 : event.clientY - drag.y;
  if (!dragged) {
    if (Math.abs(dx) + Math.abs(dy) <= 5) return;
    dragged = true;
    field.setPointerCapture(event.pointerId);
    field.classList.add('is-dragging', 'has-dragged');
  }
  state.x = drag.fromX + dx;
  state.y = drag.fromY + dy;
  movePan();
});
const endDrag = () => { drag = null; field.classList.remove('is-dragging'); };
field.addEventListener('pointerup', endDrag);
field.addEventListener('pointercancel', endDrag);
window.addEventListener('pointerup', endDrag);
field.addEventListener('dragstart', event => event.preventDefault());
function insideField(node) {
  const tile = node.getBoundingClientRect(), bounds = field.getBoundingClientRect();
  return tile.left >= bounds.left && tile.right <= bounds.right && tile.top >= bounds.top && tile.bottom <= bounds.bottom;
}
// Only reset a dragged scatter if a keyboard user reaches a clipped tile.
main.addEventListener('focusin', event => {
  // Native dialog close can briefly refocus a partially visible opener.
  if (!grid || document.body.classList.contains('ix-view-open')) return;
  if (!event.target.matches(':focus-visible') || insideField(event.target)) return;
  field.scrollLeft = 0;
  state.x = state.y = 0;
  movePan();
  event.target.scrollIntoView({block: 'nearest', behavior: 'instant'});
});

/* Larger view. Each piece has its own address (#case-for-support), so Back closes it and links can be shared. */
const view = document.querySelector('.ix-view');
const part = name => view.querySelector('.ix-view-' + name);
const stage = part('stage').querySelector('img');
const video = part('stage').querySelector('video');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
function stopVideo() { video.pause(); video.removeAttribute('src'); video.load(); }
let current = null, shownImage = 0, opened = false;
let returnTile;

function showImage(index) {
  const {images} = current;
  shownImage = (index + images.length) % images.length;
  const image = images[shownImage];
  stage.removeAttribute('src'); // Never leave the last picture under a new caption while loading.
  stopVideo();
  stage.hidden = !!image.video;
  video.hidden = !image.video;
  if (image.video) {
    video.width = image.w;
    video.height = image.h;
    video.poster = image.large;
    video.setAttribute('aria-label', image.alt);
    video.src = image.video;
    if (!reduceMotion.matches) video.play().catch(() => {});
  }
  stage.width = image.w;
  stage.height = image.h;
  if (!image.video) stage.src = image.large;
  stage.alt = image.alt;
  part('count').textContent = images.length > 1 ? `${shownImage + 1} / ${images.length}` : '';
  part('caption').textContent = image.caption;
  part('thumbs').querySelectorAll('button').forEach((button, i) => {
    button.setAttribute('aria-current', String(i === shownImage));
    if (i === shownImage) part('thumbs').scrollTo({left: button.offsetLeft - part('thumbs').clientWidth / 2 + button.offsetWidth / 2});
  });
}

function showPiece(piece, image = 0) {
  current = piece;
  returnTile = nodes[tiles.findIndex(tile => tile.piece === piece && tile.image === image)];
  const names = piece.kinds.map(key => kinds.find(([kind]) => kind === key)[1]);
  part('text').innerHTML = `<p class="type-eyebrow">${names.join(', ')}</p><h2 id="ix-view-title">${piece.title}</h2><p class="ix-view-about">${piece.text}</p>${
    piece.client || piece.live ? `<div class="ix-view-credit">${piece.client ? `<p>Client: ${piece.client}</p>` : ''}${piece.live ? `<a href="${piece.live}" target="_blank" rel="noopener noreferrer">Live site <span aria-hidden="true">↗</span><span class="ix-status"> (opens in a new tab)</span></a>` : ''}</div>` : ''}`;
  part('controls').hidden = piece.images.length < 2;
  part('thumbs').innerHTML = piece.images.length < 2 ? '' : piece.images.map((item, i) => `<button type="button" aria-label="Image ${i + 1}, ${item.caption || item.alt}"><img src="${item.thumb}" alt=""></button>`).join('');
  if (!view.open) {
    view.showModal();
    document.body.classList.add('ix-view-open');
    part('close').focus({focusVisible: false});
  }
  showImage(image);
  view.scrollTop = 0;
}

function hidePiece() {
  if (!view.open) return;
  view.close();
  stopVideo();
  document.body.classList.remove('ix-view-open');
  // A repeat can be visible while its real link is outside the dragged field.
  const target = returnTile && !returnTile.classList.contains('is-out') && insideField(returnTile) ? returnTile : field;
  // Let Back finish restoring the skip-link fragment (#pieces) before moving focus.
  requestAnimationFrame(() => {
    if (view.open) return;
    target.focus({preventScroll: true});
    if (target !== field) target.scrollIntoView({block: 'nearest', behavior: 'instant'});
  });
}

function closePiece() {
  if (opened) return history.back();
  history.replaceState(null, '', location.pathname + location.search);
  hidePiece();
}

// The address decides what's open: this runs on load, on Back and Forward, and when a link changes it.
function syncToAddress() {
  const piece = byId.get(decodeURIComponent(location.hash.slice(1)));
  opened = !!history.state?.piece;
  if (piece) showPiece(piece, history.state?.image ?? 0);
  else hidePiece();
}
window.addEventListener('popstate', syncToAddress);

field.addEventListener('click', event => {
  if (dragged && event.detail) { event.preventDefault(); dragged = false; return; }
  const link = event.target.closest('.ix-tile');
  if (!link) return;
  if (event.metaKey || event.ctrlKey || event.shiftKey) {
    if (copies.contains(link)) window.open(nodes[link.dataset.tile].href, '_blank', 'noopener');
    return;
  }
  const {piece, image} = tiles[link.dataset.tile];
  event.preventDefault();
  history.pushState({piece: piece.id, image}, '', '#' + piece.id);
  opened = true;
  showPiece(piece, image);
}, true);

part('close').addEventListener('click', closePiece);
part('thumbs').addEventListener('click', event => {
  const button = event.target.closest('button');
  if (button) showImage([...part('thumbs').children].indexOf(button));
});
part('arrows').addEventListener('click', event => {
  const button = event.target.closest('button');
  if (button) showImage(shownImage + Number(button.dataset.step));
});
view.addEventListener('cancel', event => { event.preventDefault(); closePiece(); });
view.addEventListener('keydown', event => {
  if (event.target === video || current.images.length < 2 || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  showImage(shownImage + (event.key === 'ArrowRight' ? 1 : -1));
});
syncToAddress();
