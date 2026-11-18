// Adapted from https://typographic-experiments.vercel.app/thanks-grid/ — Version 3.
/*
 * THANKS GRID — a drop-in generative "Thanks for reading" block.
 *
 * Grid style ported from Amnon Owed's "InsideOutsideText" example
 * (Generative Typography with Processing, CreativeApplications.net, 2014).
 * Original code © 2014 Amnon Owed, MIT License.
 *
 * USAGE
 *   1. In your <head>, add two script tags, in this order:
 *        p5.js   → src="https://cdn.jsdelivr.net/npm/p5@1.11.13/lib/p5.min.js"
 *        this file → src="thanks-grid.js" with the defer attribute
 *      (You can also paste this whole file inside a script tag at the end of
 *      your <body>, after the p5.js tag.)
 *   2. Add a container anywhere and give it a height in your CSS:
 *        <div class="thanks-grid" data-text="Thanks for reading"></div>
 *
 * The block uses the container's own CSS for its look:
 *   font-family / font-weight → the typeface of the letters (your site font works)
 *   color                     → the dots and lines
 *   background                → shows through (the canvas is transparent)
 *
 * Optional data attributes:
 *   data-text="…"            the words (use \n for a line break)          default "Thanks for reading"
 *   data-style="topo"        topographic contour lines instead of the grid default "grid"
 *   data-reveal="spotlight"  only show what's near the pointer            default off
 *   data-radius="180"        spotlight size in pixels
 *   data-dim="0.08"          how visible things are outside the spotlight (0 = hidden)
 *   data-motion="breathe"    slow movement even when nobody is hovering
 *   data-speed="1"           movement speed (0.5 = slower, 2 = faster)
 *   data-invert="true"       grid: dots outside the letters · topo: letters become valleys
 *
 *   Grid only:
 *   data-dot="square"        square dots instead of round ones             default "round"
 *   data-layout="offset"     every other row shifted half a cell          default "straight"
 *   data-rest="0.35"         grid density when the pointer is away (0 = coarse, 1 = fine)
 *   data-depth="1"           how much breathing changes the dot size
 *
 *   Topo only:
 *   data-levels="18"         number of contour lines (more = denser map)
 *   data-mouse="loosen"      pointer works as a focus knob: high = loose, wandering lines
 *                            (hard to read), low = tight lines (clear). Away = loose.
 *   data-loose="blobs"       what the loosest state looks like (with data-mouse="loosen"):
 *                              "blobs" → the words melt into a few soft shapes (version 1)
 *                              "one"   → the words melt into a single soft shape
 *                              "field" → contour lines run across the whole width; as you
 *                                        focus they close in on the middle and form the letters
 *   data-looseness="1"       how loose the loosest state is. With data-loose="field" it works
 *                            like zooming in: 3 = a third as many lines, swells 3× bigger
 *   data-return="3"          seconds to drift back to the resting state after the pointer
 *                            leaves (default 4 with data-mouse="loosen", otherwise 0.5)
 *   data-curve="1"           how much the lines bend (with data-loose="field"): 2 = twice as curvy
 *   data-weight="3"          line thickness in px at the loosest state, thinning to normal
 *                            as you focus (max 3)
 *
 *   Both styles:
 *   data-background="none"   draw only the letters: no lines on the empty space around them
 *
 * Only the pointer *inside the container* affects the block. p5 runs in
 * "instance mode", so it doesn't touch the rest of your page's JavaScript.
 */

  "use strict";

  function initThanksGrid(container) {
    const d = container.dataset;
    const settings = {
      text: (d.text || "Thanks for reading").replace(/\\n/g, "\n"),
      style: d.style || "grid",
      reveal: d.reveal || "none",
      radius: parseFloat(d.radius || "180"),
      dim: parseFloat(d.dim || "0.08"),
      motion: d.motion || "none",
      speed: parseFloat(d.speed || "1"),
      invert: d.invert === "true",
      dot: d.dot || "round",
      layout: d.layout || "straight",
      rest: parseFloat(d.rest || (d.mouse === "loosen" ? "0" : "0.35")),
      mouse: d.mouse || "",
      loose: d.loose || "blobs",
      looseness: Math.max(0.25, parseFloat(d.looseness || "1")),
      weight: Math.min(3, Math.max(0, parseFloat(d.weight || "0"))),
      curve: Math.max(0, parseFloat(d.curve || "1")),
      returnTime: Math.max(0.05, parseFloat(d.return || (d.mouse === "loosen" ? "4" : "0.5"))),
      background: d.background || "show",
      depth: parseFloat(d.depth || "1"),
      levels: parseInt(d.levels || (d.mouse === "loosen" ? "30" : "18"), 10),
      minCols: 30, maxCols: 200,   // grid columns at coarse … fine
      minRows: 15, maxRows: 100,   // grid rows at coarse … fine
      margin: 0.06,                // empty space around the words
    };
    const spotlight = settings.reveal === "spotlight";
    const loosen = settings.style === "topo" && settings.mouse === "loosen";
    const noBackground = settings.background === "none";

    // Accessibility: the canvas is a picture of the words, so name it.
    container.setAttribute("role", "img");
    container.setAttribute("aria-label", settings.text.replace(/\n/g, " "));

    // Movement runs only if asked for, and never for visitors who chose "reduce motion".
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const breathing = settings.motion === "breathe" && !reduceMotion;
    let onScreen = true;

    let mask = null;        // 1 = pixel inside a letter
    let unit = 1;           // text size relative to the tutorial's 500px
    let ink = [0, 0, 0];
    let topo = null;        // blurred, low-resolution copy of the mask for the terrain
    let letters = null;     // the words drawn in ink, smooth-edged (used as the solid fill when fully in focus)

    // The pointer, as a 0–1 fraction of the block (for grid density)…
    const target = { x: settings.rest, y: settings.rest };
    const current = { x: settings.rest, y: settings.rest };
    // …and in pixels (for the spotlight and the topo hill). amt: 0 = away, 1 = here.
    const pointer = { x: 0, y: 0, amt: 0 };
    let returning = null; // set when the pointer leaves: where the glide back to rest starts
    const eased = { x: 0, y: 0, amt: 0 };

    // ── the sketch, in p5 instance mode: everything p5 lives on "p" ──
    const sketch = (p) => {
      p.setup = () => {
        const c = p.createCanvas(Math.max(1, container.clientWidth), Math.max(1, container.clientHeight));
        c.elt.style.display = "block";
        c.elt.setAttribute("aria-hidden", "true");
        p.noLoop(); // only animate while something is changing
        p.noiseDetail(3, 0.5); // slightly simpler noise: looks the same here, costs less
        if (settings.style === "topo") p.frameRate(30); // contours move slowly; 30 fps is plenty
        readInk();
        // wait for the web font, so the letters are measured in the right typeface
        document.fonts.load(fontSpec(100), settings.text).catch(() => {}).then(() => {
          buildMask();
          container.classList.add("thanks-grid-ready");
          p.redraw();
          if (breathing && onScreen) p.loop();
        });
      };

      p.draw = () => {
        if (!mask) return;
        // ease everything toward where the pointer is
        if (returning) {
          // the pointer left: glide back to rest over data-return seconds, easing in and out
          const e = Math.min(1, (performance.now() - returning.time) / (settings.returnTime * 1000));
          // a quick first move (so it's clear it's changing back), then a slow, gentle glide
          // through the rest, so viewers can watch the letters dissolve
          const kick = 1 - Math.pow(1 - Math.min(1, e / 0.15), 3); // fast, over the first 15%
          const glide = e * e * (3 - 2 * e);                        // slow, over the whole time
          const s = 0.35 * kick + 0.65 * glide;
          current.x = returning.x + (target.x - returning.x) * s;
          current.y = returning.y + (target.y - returning.y) * s;
          if (e >= 1) returning = null;
        } else {
          // the pointer is here: follow it quickly
          current.x += (target.x - current.x) * 0.15;
          current.y += (target.y - current.y) * 0.15;
        }
        eased.x += (pointer.x - eased.x) * 0.25;
        eased.y += (pointer.y - eased.y) * 0.25;
        eased.amt += (pointer.amt - eased.amt) * 0.12;
        const settled =
          Math.abs(target.x - current.x) < 0.001 && Math.abs(target.y - current.y) < 0.001 &&
          Math.abs(pointer.x - eased.x) < 0.5 && Math.abs(pointer.y - eased.y) < 0.5 &&
          Math.abs(pointer.amt - eased.amt) < 0.005;
        if (settled) {
          current.x = target.x; current.y = target.y;
          eased.x = pointer.x; eased.y = pointer.y; eased.amt = pointer.amt;
          if (!breathing) p.noLoop(); // a still picture doesn't need redrawing
        }
        // topo: full speed while the pointer moves; the slow idle drift only needs ~12 fps
        if (settings.style === "topo") p.frameRate(settled ? 12 : 30);
        p.clear();
        if (settings.style === "topo") drawTopo(p);
        else drawGrid(p);
        if (spotlight) applySpotlight(p);
      };
    };

    const p5Instance = new p5(sketch, container);

    // ── GRID style (InsideOutsideText) ──
    function drawGrid(p) {
      // with a spotlight, the pointer moves the light, so the grid density stays put
      const gx = spotlight ? settings.rest : current.x;
      const gy = spotlight ? settings.rest : current.y;
      const cols = Math.round(p.lerp(settings.minCols, settings.maxCols, gx));
      const rows = Math.round(p.lerp(settings.minRows, settings.maxRows, gy));
      const w = p.width / cols, h = p.height / rows, r = Math.min(w, h);
      const len = Math.max(3, 25 * unit);
      const t = p.millis() / 1000 * 0.3 * settings.speed;      // time for breathing
      const zoom = 4 / Math.max(p.width, p.height);             // size of the swells
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          // center of each cell; "offset" shifts every other row by half a cell
          const shift = settings.layout === "offset" && y % 2 === 1 ? w / 2 : 0;
          const ex = x * w + w / 2 + shift, ey = y * h + h / 2;
          if (ex > p.width) continue;
          const inside = inText(ex, ey, p);
          // breath: smooth noise over position and time, 0 = exhale … 1 = inhale
          let breath = 0.5;
          if (breathing) breath = p.constrain(p.map(p.noise(ex * zoom, ey * zoom, t), 0.3, 0.7, 0, 1), 0, 1);
          if (settings.invert ? !inside : inside) {
            p.noStroke();
            p.fill(ink[0], ink[1], ink[2]);
            let size = breathing ? r * (1 - 0.65 * settings.depth * (1 - breath)) : r;
            size = Math.max(0, size);
            if (settings.dot === "square") {
              // squares fill more of the cell than circles, so shrink them a bit to keep a gap
              const s = size * 0.8;
              p.rect(ex - s / 2, ey - s / 2, s, s);
            } else {
              p.ellipse(ex, ey, size, size);
            }
          } else if (!noBackground) {
            p.stroke(ink[0], ink[1], ink[2], breathing ? 40 + 80 * breath : 90);
            p.strokeWeight(0.5);
            p.line(ex - len / 2, ey - len / 2, ex + len / 2, ey + len / 2);
          }
        }
      }
    }

    // ── TOPO style ──
    // The letters become a raised plateau (a blurred copy of the stencil), sitting
    // on gently rolling ground made from noise. Contour lines are traced where the
    // terrain crosses each height, like a hiking map. The pointer raises a hill.
    function buildTopo(W, H) {
      // sample spacing in px (smaller = finer but slower); the focus effect needs finer detail
      const step = loosen ? Math.max(3, Math.round(Math.min(W, H) / 120)) : Math.max(4, Math.round(Math.min(W, H) / 85));
      const cols = Math.ceil(W / step) + 1, rows = Math.ceil(H / step) + 1;
      let f = new Float32Array(cols * rows);
      // how much of the area around each sample point is inside a letter (0–1), for smooth edges
      const half = Math.max(1, Math.floor(step / 2));
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          let sum = 0, n = 0;
          for (let yy = j * step - half; yy <= j * step + half; yy++) {
            for (let xx = i * step - half; xx <= i * step + half; xx++) {
              if (xx >= 0 && yy >= 0 && xx < W && yy < H) { sum += mask[yy * W + xx]; n++; }
            }
          }
          f[j * cols + i] = n ? sum / n : 0;
        }
      }
      const raw = f;
      // blur twice so letter edges become slopes instead of cliffs
      const radius = Math.max(1, Math.round((14 * unit + 3) / step));
      f = blur(f, cols, rows, radius);
      f = blur(f, cols, rows, radius);
      // For "loosen": prepare the letters blurred by several amounts, from very soft
      // (loose) to barely softened (tight). Each frame blends the two nearest ones.
      let blurs = null;
      if (loosen) {
        const tight = 1;
        const looseSize = { blobs: 150 * unit + 16, one: 140 * unit + 18, field: 90 * unit + 12 }[settings.loose] || 150 * unit + 16;
        const loose = Math.max(tight + 4, Math.round(looseSize * settings.looseness / step));
        blurs = [];
        const N = 8;
        for (let k = 0; k < N - 1; k++) {
          const r = Math.max(1, Math.round(loose * Math.pow(tight / loose, k / (N - 2)))); // index 0 = loosest
          let level = blur(blur(raw, cols, rows, r), cols, rows, r);
          if (settings.loose === "one") {
            // a wide blur flattens out; stretch it back up so its shape stays defined
            let max = 0;
            for (let i = 0; i < level.length; i++) if (level[i] > max) max = level[i];
            if (max > 0) for (let i = 0; i < level.length; i++) level[i] /= max;
            // the two loosest steps blend toward one soft rounded shape around all the words
            if (k <= 1) {
              const pebble = pebbleShape(raw, cols, rows);
              const w = k === 0 ? 1 : 0.5;
              for (let i = 0; i < level.length; i++) level[i] = pebble[i] * w + level[i] * (1 - w);
            }
          }
          blurs.push(level);
        }
        // The tightest step is a "dome" instead of a blur: height rises steadily from each
        // letter's edge to its center, so the contour lines fill the whole letter as rings.
        blurs.push(dome(raw, cols, rows, step));
      }
      topo = { step, cols, rows, base: f, blurs, mix: new Float32Array(cols * rows), field: new Float32Array(cols * rows) };
    }

    // One soft, rounded shape (a "superellipse", between a rectangle and an oval) that
    // covers the words' bounding box: used as the loosest state for data-loose="one".
    function pebbleShape(raw, cols, rows) {
      let minX = cols, maxX = 0, minY = rows, maxY = 0;
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
        if (raw[j * cols + i] > 0.5) {
          if (i < minX) minX = i; if (i > maxX) maxX = i;
          if (j < minY) minY = j; if (j > maxY) maxY = j;
        }
      }
      const out = new Float32Array(raw.length);
      if (maxX < minX) return out;
      const cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;
      const hw = (maxX - minX) / 2 + 1, hh = (maxY - minY) / 2 + 1;
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
        const dx = Math.abs(i - cx) / hw, dy = Math.abs(j - cy) / hh;
        const d = Math.pow(Math.pow(dx, 4) + Math.pow(dy, 4), 0.25); // 1 = on the edge
        const t = Math.min(1, Math.max(0, (1 - d) / 0.45));            // soft falloff inside the edge
        out[j * cols + i] = t * t * (3 - 2 * t);
      }
      return out;
    }

    // Distance from the nearest edge, for every point inside a letter (a "chamfer" distance:
    // one sweep down-right, one sweep up-left). Turned into heights: 0 at the edge, 1 deep inside.
    function dome(raw, cols, rows, step) {
      const D = new Float32Array(raw.length);
      for (let i = 0; i < raw.length; i++) D[i] = raw[i] > 0.5 ? 1e9 : 0;
      const at = (i, j) => (i < 0 || j < 0 || i >= cols || j >= rows ? 0 : D[j * cols + i]);
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
        const k = j * cols + i;
        if (D[k]) D[k] = Math.min(D[k], at(i - 1, j) + 1, at(i, j - 1) + 1, at(i - 1, j - 1) + 1.414, at(i + 1, j - 1) + 1.414);
      }
      for (let j = rows - 1; j >= 0; j--) for (let i = cols - 1; i >= 0; i--) {
        const k = j * cols + i;
        if (D[k]) D[k] = Math.min(D[k], at(i + 1, j) + 1, at(i, j + 1) + 1, at(i + 1, j + 1) + 1.414, at(i - 1, j + 1) + 1.414);
      }
      // Height rises a fixed amount per pixel of depth, so the rings are evenly spaced
      // (about RING_PX apart) no matter how thick each stroke is.
      const RING_PX = 1.0;
      const nLevels = Math.max(4, settings.levels);
      const levelStep = (1.25 - 0.1) / nLevels;   // height between two contour lines
      const perPx = levelStep / RING_PX / 0.62;   // 0.62: the letters' height factor in drawTopo
      const start = 0.1 / 0.62;                   // the first line sits right on the outline
      const out = new Float32Array(raw.length);
      for (let i = 0; i < D.length; i++) {
        // partial cells at the edge (coverage below 0.5) ramp up smoothly to the outline
        out[i] = D[i] > 0 ? start + (D[i] - 0.5) * step * perPx : start * Math.min(1, raw[i] * 2);
      }
      return blur(out, cols, rows, 1); // soften the stair-steps of the grid
    }

    function blur(src, cols, rows, r) {
      const tmp = new Float32Array(src.length), out = new Float32Array(src.length);
      for (let j = 0; j < rows; j++) {          // horizontal pass
        for (let i = 0; i < cols; i++) {
          let s = 0, n = 0;
          for (let k = -r; k <= r; k++) { const ii = i + k; if (ii >= 0 && ii < cols) { s += src[j * cols + ii]; n++; } }
          tmp[j * cols + i] = s / n;
        }
      }
      for (let j = 0; j < rows; j++) {          // vertical pass
        for (let i = 0; i < cols; i++) {
          let s = 0, n = 0;
          for (let k = -r; k <= r; k++) { const jj = j + k; if (jj >= 0 && jj < rows) { s += tmp[jj * cols + i]; n++; } }
          out[j * cols + i] = s / n;
        }
      }
      return out;
    }

    function drawTopo(p) {
      if (!topo) return;
      const { step, cols, rows, field } = topo;
      let base = topo.base;
      let wander = 0.55; // how much the noise bends the lines
      let focus = 0;
      if (loosen) {
        // current.y: 0 = pointer at the top (loose) … 1 = at the bottom (tight)
        // (the bottom 15% of the block is fully in focus, so it's easy to reach)
        focus = Math.min(1, current.y / 0.85);
        const v = focus * (topo.blurs.length - 1);
        const k = Math.min(topo.blurs.length - 2, Math.floor(v)), f = v - k;
        const A = topo.blurs[k], B = topo.blurs[k + 1];
        for (let i = 0; i < base.length; i++) topo.mix[i] = A[i] + (B[i] - A[i]) * f;
        base = topo.mix;
        // "one" stays calmer so it doesn't split apart; "field" handles looseness as a zoom instead
        const maxWander = (settings.loose === "one" ? 0.55 : 1.0) * (settings.loose === "field" ? 1 : settings.looseness);
        wander = maxWander - (maxWander - 0.04) * Math.pow(focus, 0.7); // wobbly when loose, almost still when tight
      }
      const t = breathing ? p.millis() / 1000 * 0.06 * settings.speed : 0;
      const zoom = 3 / Math.max(p.width, p.height);
      const sign = settings.invert ? -1 : 1;
      // the pointer's hill (only when there's no spotlight; then the light does the work)
      const hillR = Math.min(p.width, p.height) * 0.22;
      const hill = spotlight || loosen || noBackground ? 0 : 0.45 * eased.amt;

      // "field": when loose, a long ridge along the middle of the block, so its contour lines
      // run across the full width above and below it. As you focus, the ridge sinks away and
      // the lines from the top and the bottom close in on the middle, where the words are.
      const fieldMode = loosen && settings.loose === "field";
      const ground = fieldMode ? Math.pow(1 - focus, 1.6) : 0; // 1 = all landscape … 0 = gone
      const lift = fieldMode ? 0.4 + 0.6 * focus : 1;          // how much the letters stand out

      // 1. build the terrain height at every sample point
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const x = i * step, y = j * step;
          const b = base[j * cols + i], n = p.noise(x * zoom, y * zoom, t);
          // with no background, the ground is flat (height 0) away from the letters
          let h = noBackground ? b * (0.62 * sign + wander * n) : 0.62 * sign * b + wander * n;
          if (fieldMode) {
            h = lift * b * (0.62 * sign + 0.3 * wander * n);
            if (ground > 0.001) {
              // stretched noise (wide, short hills) keeps the lines running sideways
              // looseness works like zooming in: swells get bigger, and the landscape's height
              // range shrinks, so fewer contour lines fit across the block
              const L = settings.looseness;
              // data-curve: taller bends, and a few more of them along the width
              const C = settings.curve;
              const bends = C > 1 ? Math.pow(C, 1.5) / Math.sqrt(L) : 1 / L; // more waves across the width
              const n2 = p.noise(x * zoom * 0.35 * bends + 50, y * zoom * 1.8 / L, t * 1.5);
              const fromMiddle = (y - p.height / 2) / (p.height / 2); // -1 top … 0 middle … 1 bottom
              const ridge = 1 - Math.sqrt(fromMiddle * fromMiddle + 0.003); // highest along the middle
              const amp = C > 1 ? 0.4 * C * C : 0.5 * C;                          // and taller
              h += ground * (0.06 + (0.98 * ridge + amp * (n2 - 0.5)) / L);
            }
          }
          if (hill) {
            const dx = x - eased.x, dy = y - eased.y;
            h += hill * Math.exp(-(dx * dx + dy * dy) / (2 * hillR * hillR / 4));
          }
          // Taper vertically to keep contours inside the top and bottom,
          // while letting the field continue beyond the left and right edges.
          if (fieldMode && d.bounds === "closed") {
            const inset = 6;
            const feather = Math.min(p.width, p.height) * 0.09;
            const distance = Math.min(y, p.height - y);
            const edge = Math.max(0, Math.min(1, (distance - inset) / feather));
            h *= edge * edge * (3 - 2 * edge);
          }
          field[j * cols + i] = h;
        }
      }

      // In the last stretch of focus, the packed rings merge into solid ink: fade in a fill
      // of the true letter shapes underneath them, so the clearest state is also the fullest.
      if (loosen && focus > 0.55 && letters) {
        const e = Math.min(1, (focus - 0.55) / 0.45);
        p.drawingContext.save();
        p.drawingContext.globalAlpha = e * e * (3 - 2 * e); // smooth ease-in
        p.drawingContext.drawImage(letters, 0, 0, p.width, p.height);
        p.drawingContext.restore();
      }

      // 2. trace each contour level with "marching squares"
      const ctx = p.drawingContext;
      const lo = settings.invert ? -0.62 : 0.1, hi = settings.invert ? 0.55 : 1.25;
      const n = Math.max(4, settings.levels);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      for (let L = 1; L < n; L++) {
        const level = lo + (hi - lo) * (L / n);
        const index = L % 5 === 0; // every 5th line is an "index contour", drawn heavier, as on real maps
        // in focus, all lines get the same, slightly heavier weight so the rings read as a fill
        const f2 = focus * focus;
        const resolve = Math.max(0, Math.min(1, (focus - 0.75) / 0.25));
        const alpha = ((index ? 0.95 : 0.55) * (1 - f2) + 0.95 * f2) * (1 - resolve * resolve * (3 - 2 * resolve));
        ctx.strokeStyle = `rgba(${ink[0]}, ${ink[1]}, ${ink[2]}, ${alpha})`;
        let width = (index ? 1.4 : 0.75) * (1 - f2) + 1.15 * f2;
        if (loosen && settings.weight > 0) {
          // thick when loose, thinning to the normal weight as you focus
          const k = Math.pow(focus, 0.8);
          width = settings.weight * (1 - k) + width * k;
        }
        ctx.lineWidth = width;
        ctx.beginPath();
        traceLevel(ctx, field, cols, rows, step, level);
        ctx.stroke();
      }
    }

    // Marching squares: look at each little square of four sample points. If the
    // contour height falls between two corners, the line crosses that edge; find
    // where by interpolating, and connect the crossings.
    function traceLevel(ctx, f, cols, rows, step, level) {
      for (let j = 0; j < rows - 1; j++) {
        for (let i = 0; i < cols - 1; i++) {
          const a = f[j * cols + i], b = f[j * cols + i + 1];
          const c = f[(j + 1) * cols + i + 1], dd = f[(j + 1) * cols + i];
          const idx = (a > level ? 8 : 0) | (b > level ? 4 : 0) | (c > level ? 2 : 0) | (dd > level ? 1 : 0);
          if (idx === 0 || idx === 15) continue;
          const x = i * step, y = j * step;
          const top = [x + step * (level - a) / (b - a), y];
          const right = [x + step, y + step * (level - b) / (c - b)];
          const bottom = [x + step * (level - dd) / (c - dd), y + step];
          const left = [x, y + step * (level - a) / (dd - a)];
          const seg = (p1, p2) => { ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); };
          switch (idx) {
            case 1: case 14: seg(left, bottom); break;
            case 2: case 13: seg(bottom, right); break;
            case 3: case 12: seg(left, right); break;
            case 4: case 11: seg(top, right); break;
            case 5: seg(top, right); seg(left, bottom); break;
            case 6: case 9: seg(top, bottom); break;
            case 7: case 8: seg(left, top); break;
            case 10: seg(left, top); seg(bottom, right); break;
          }
        }
      }
    }

    // ── SPOTLIGHT ──
    // After drawing, keep only a soft circle around the pointer at full strength;
    // everything else fades to data-dim.
    function applySpotlight(p) {
      const ctx = p.drawingContext;
      const R = settings.radius;
      const center = settings.dim + (1 - settings.dim) * eased.amt;
      const g = ctx.createRadialGradient(eased.x, eased.y, 0, eased.x, eased.y, R);
      g.addColorStop(0, `rgba(0,0,0,${center})`);
      g.addColorStop(0.55, `rgba(0,0,0,${center})`);
      g.addColorStop(1, `rgba(0,0,0,${settings.dim})`);
      ctx.save();
      ctx.globalCompositeOperation = "destination-in";
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, p.width, p.height);
      ctx.restore();
    }

    // ── the hidden stencil ──
    function fontSpec(size) {
      const cs = getComputedStyle(container);
      return `${cs.fontStyle} ${cs.fontWeight} ${size}px ${cs.fontFamily}`;
    }

    function buildMask() {
      const W = p5Instance.width, H = p5Instance.height;
      const off = document.createElement("canvas");
      off.width = W;
      off.height = H;
      const ctx = off.getContext("2d", { willReadFrequently: true });
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = `rgb(${ink[0]}, ${ink[1]}, ${ink[2]})`; // ink color, so it can double as the fill
      const m = Math.min(W, H) * settings.margin;
      const layout = fitText(ctx, settings.text, W - 2 * m, H - 2 * m);
      ctx.font = fontSpec(layout.size);
      layout.lines.forEach((line, i) => {
        ctx.fillText(line, W / 2, H / 2 + (i - (layout.lines.length - 1) / 2) * layout.leading);
      });
      unit = layout.size / 500;
      const px = ctx.getImageData(0, 0, W, H).data;
      mask = new Uint8Array(W * H);
      for (let i = 0; i < mask.length; i++) mask[i] = px[i * 4 + 3] > 127 ? 1 : 0;
      // Render the final letterforms at display resolution; the terrain mask
      // stays lightweight and independent of the crisp final text.
      const density = p5Instance.pixelDensity();
      letters = document.createElement("canvas");
      letters.width = Math.round(W * density);
      letters.height = Math.round(H * density);
      const letterCtx = letters.getContext("2d");
      letterCtx.scale(density, density);
      letterCtx.textAlign = "center";
      letterCtx.textBaseline = "middle";
      letterCtx.font = fontSpec(layout.size);
      letterCtx.fillStyle = ctx.fillStyle;
      layout.lines.forEach((line, i) => {
        letterCtx.fillText(line, W / 2, H / 2 + (i - (layout.lines.length - 1) / 2) * layout.leading);
      });
      if (settings.style === "topo") buildTopo(W, H);
    }

    function fitText(ctx, text, maxW, maxH) {
      if (d.layoutText === "single") {
        const line = text.replace(/\s+/g, " ").trim();
        let size = Math.min(parseFloat(d.fontSize || "96"), maxH / 1.02);
        ctx.font = fontSpec(size);
        while (ctx.measureText(line).width > maxW && size > 6) {
          size *= 0.96;
          ctx.font = fontSpec(size);
        }
        return { size, lines: [line], leading: size * 1.02 };
      }
      const paras = text.split("\n").map((t) => t.trim().split(/\s+/).filter(Boolean));
      for (let size = Math.min(maxW, maxH); size > 6; size *= 0.96) {
        ctx.font = fontSpec(size);
        const lines = paras.flatMap((words) => wrap(ctx, words, maxW));
        const leading = size * 1.02;
        const widest = Math.max(0, ...lines.map((l) => ctx.measureText(l).width));
        if (widest <= maxW && lines.length * leading <= maxH) return { size, lines, leading };
      }
      return { size: 6, lines: paras.map((w) => w.join(" ")), leading: 6 };
    }

    function wrap(ctx, words, maxW) {
      const lines = [];
      let line = "";
      for (const w of words) {
        const test = line ? line + " " + w : w;
        if (line && ctx.measureText(test).width > maxW) { lines.push(line); line = w; }
        else line = test;
      }
      if (line) lines.push(line);
      return lines;
    }

    function inText(x, y, p) {
      x = Math.floor(x); y = Math.floor(y);
      if (x < 0 || y < 0 || x >= p.width || y >= p.height) return false;
      return mask[y * p.width + x] === 1;
    }

    function readInk() {
      const m = getComputedStyle(container).color.match(/\d+(\.\d+)?/g) || ["0", "0", "0"];
      ink = m.slice(0, 3).map(Number);
    }

    // ── pointer: only events on this container affect the block ──
    function aim(e) {
      const r = container.getBoundingClientRect();
      target.x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
      target.y = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
      if (pointer.amt === 0) { eased.x = pointer.x; eased.y = pointer.y; } // light appears where you enter
      returning = null;
      pointer.amt = 1;
      p5Instance.loop();
    }
    container.addEventListener("pointermove", aim);
    container.addEventListener("pointerdown", aim);
    container.addEventListener("pointerleave", () => {
      returning = { x: current.x, y: current.y, time: performance.now() };
      target.x = settings.rest;
      target.y = settings.rest;
      pointer.amt = 0;
      p5Instance.loop();
    });

    // ── keep it sized to the container (and re-read colors, e.g. dark mode) ──
    let resizeTimer;
    new ResizeObserver(() => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        const w = Math.max(1, container.clientWidth), h = Math.max(1, container.clientHeight);
        if (w === p5Instance.width && h === p5Instance.height) return;
        p5Instance.resizeCanvas(w, h);
        readInk();
        buildMask();
        p5Instance.redraw();
      }, 100);
    }).observe(container);

    // pause the animation while the block is scrolled out of view (saves battery)
    new IntersectionObserver((entries) => {
      onScreen = entries[0].isIntersecting;
      if (!breathing) return;
      if (onScreen) p5Instance.loop();
      else p5Instance.noLoop();
    }).observe(container);

    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
      readInk();
      buildMask(); // the fill uses the ink color
      p5Instance.redraw();
    });
  }

  // Shows a plain message inside the block when setup goes wrong, so it never fails silently.
  function showProblem(container, message) {
    console.warn("thanks-grid: " + message);

  }

  export function initializeThanksGrids() {
    const blocks = document.querySelectorAll(".thanks-grid");
    if (!blocks.length) console.warn('thanks-grid: no element with class="thanks-grid" on this page');
    blocks.forEach((container) => {
      if (container.dataset.initialized || matchMedia("(prefers-reduced-motion: reduce), (hover: none)").matches) return;
      container.dataset.initialized = "true";
      if (typeof p5 === "undefined") {
        return showProblem(container, "p5.js didn't load. Put the p5.js <script> tag above thanks-grid.js, and check you're online.");
      }
      if (container.clientHeight < 20) {
        return showProblem(container, "this block has no height. Give .thanks-grid a height in your CSS, e.g. height: 420px;");
      }
      try { initThanksGrid(container); }
      catch (e) { showProblem(container, "something went wrong: " + e.message); }
    });
  }

