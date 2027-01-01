// The Rubenstein tower as a menu: six boxes, one per section. It starts as a sketch drawn over the tower in the About
// photo, then lifts off, turns into a small 3D model and settles in the corner of the window. Point at it to open it, drag
// to turn it, click to jump.
// It is a second way around the page, so it is hidden from screen readers and the keyboard, which have the menu bar.
import { useEffect, useRef } from "react";
import "./TowerMenu.css";

const FONT = '"Big Shoulders", "Title Fallback", sans-serif';

/* The tower, top box first, in feet, measured from photos. Each box is a six-sided plan: south end, fold
   line at y = 0, north end. g is where the glass corner starts; fs and fn mark a deep window frame on the
   south or north end. The north windows are a guess. */
const B = [
  { s: 44, sw: 5, se: 67, n: 62, nw: 2, ne: 71, h: 26, g: 32.5, fn: 1 },
  { s: 58, sw: 1, se: 72, n: 41, nw: 6, ne: 67, h: 31, fs: 1 },
  { s: 44.5, sw: 5, se: 67, n: 59, nw: 1, ne: 72, h: 30.5, g: 36.7, fn: 1 },
  { s: 58, sw: 1, se: 72, n: 41, nw: 6, ne: 67, h: 15.7, fs: 1 },
  { s: 44, sw: 5, se: 67, n: 89.6, nw: 2, ne: 70.5, h: 30.5, g: 32.3, fn: 1 },
  { s: 58, sw: 2, se: 72, n: 35, nw: 3, ne: 70, h: 32.3, base: 1 },
];
const H = B.reduce((a, b) => a + b.h, 0);
let acc = H;
for (const b of B) {
  acc -= b.h;
  b.z = acc;
}
const LOOKS = {
  line: {
    lo: [255, 255, 255],
    hi: [255, 255, 255],
    top: "#ffffff",
    glass: "#ffffff",
    ink: "#13294b",
    rib: 0.3,
    shade: 0,
    ground: "transparent",
    name: "#13294b",
    on: "#7a0019",
  },
  dusk: {
    lo: [44, 62, 98],
    hi: [104, 122, 156],
    top: "#8393b3",
    glass: "#c98f3d",
    ink: "#0a1730",
    rib: 0.35,
    shade: 0.3,
    ground: "rgba(0,0,0,.28)",
    name: "#c9d2e3",
    on: "#ffd27a",
  },
};
/* Where the camera stood for the photo, fitted to the building's edges in it. Feet, and pixels of the
   1100-pixel-wide photo. MID is the middle of the tower; from there the camera sees it at yaw and pitch. */
const MID = [36, 6, 96];
const SHOT = { width: 1100, yaw: 0.642059, pitch: 0.0456668, x: 549.9, y: 489.8, focal: 1172.7, wing: 576 };
{
  const [x, y, z] = [MID[0] - 227.763, MID[1] + 255.476, MID[2] - 86.627],
    fw = y * Math.cos(SHOT.yaw) - x * Math.sin(SHOT.yaw);
  SHOT.r = x * Math.cos(SHOT.yaw) + y * Math.sin(SHOT.yaw);
  SHOT.depth = fw * Math.cos(SHOT.pitch) - z * Math.sin(SHOT.pitch);
  SHOT.up = fw * Math.sin(SHOT.pitch) + z * Math.cos(SHOT.pitch);
}
/* In seconds: the sketch is drawn over the photo, then travels to the corner. */
const DRAW = 1.2,
  GLIDE = 1.4;
const isDark = (colour) => colour.match(/\d+/g).reduce((a, v, i) => (i < 3 ? a + +v : a), 0) < 300;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t)),
  rgb = (a) => `rgb(${a})`,
  hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)),
  L = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

// Draws the tower into c, W by HH pixels. Returns the click areas: [box, outline], names last.
// back is the page colour behind the small tower, for a soft edge around the names when it lies over text.
// Until it reaches the corner, intro says where the photo is: { x, y, width }, how much of the sketch is drawn (ink, 0 to 1)
// and how far it has turned from the photo's view into the model (m, 0 to 1).
function drawTower(c, W, HH, cur, act, items, dusk, intro, back) {
  const K = LOOKS[dusk ? "dusk" : "line"],
    small = W < 150,
    names = clamp((W - 190) / 60, 0, 1) * cur.e,
    pad = names * (18 + 0.15 * W),
    s = Math.min((W - pad) / 186, HH / 262),
    cx = pad + (W - pad) / 2,
    m = intro ? intro.m : 1,
    k = 1 - m, // perspective: 1 as in the photo, 0 for the flat view of the model
    yaw = SHOT.yaw + (cur.yaw - SHOT.yaw) * m,
    pitch = SHOT.pitch + (cur.pitch - SHOT.pitch) * m,
    cp = Math.cos(pitch),
    sp = Math.sin(pitch),
    sa = Math.sin(yaw),
    ca = Math.cos(yaw),
    solid = clamp(m * 1.5 - 0.2, 0, 1), // the faces fill in
    detail = clamp(m * 2 - 0.8, 0, 1), // then the windows and ribs
    shot = intro ? intro.width / SHOT.width : 1,
    size = intro ? ((shot * SHOT.focal) / SHOT.depth) ** k * s ** m : s,
    px = intro ? (intro.x + shot * SHOT.x) * k * k + cx * (1 - k * k) : cx, // to the margin first, clear of the text
    py = intro ? (intro.y + shot * SHOT.y) * k + (HH / 2) * m : HH / 2,
    eye = k ? MID[2] - k * SHOT.up * cp + (SHOT.depth / k) * sp : Infinity; // the height the tower is seen from
  // White lines over the photo or a dark page, until the faces have filled in. Ink on the light page.
  const ink = intro && (intro.over || dusk) ? rgb(mix([255, 255, 255], hex(K.ink), clamp(m * 2.2 - 0.7, 0, 1))) : K.ink;
  c.lineJoin = "round";
  const P = (p, z) => {
    const x = p[0] - MID[0],
      y = p[1] - MID[1],
      h = z - MID[2],
      d = x * sa - y * ca,
      q = size / (1 - (k * (d * cp + h * sp)) / SHOT.depth);
    return [px + (k * SHOT.r + x * ca + y * sa) * q, py + (d * sp - h * cp - k * SHOT.up) * q];
  };
  const path = (q) => {
    const r = new Path2D();
    q.forEach((p, i) => (i ? r.lineTo(...p) : r.moveTo(...p)));
    r.closePath();
    return r;
  };
  // Negative when a side faces the viewer. Seen from behind, its corners run the other way round.
  const turn = (q) => q.reduce((a, p, i) => a + p[0] * q[(i + 1) % q.length][1] - p[1] * q[(i + 1) % q.length][0], 0);
  const face = (q, fill, w = 1.1, alpha = detail) => {
    const r = path(q);
    c.fillStyle = fill;
    c.globalAlpha = alpha;
    c.fill(r);
    if (w) {
      c.strokeStyle = ink;
      c.lineWidth = small ? w * 0.6 : w;
      c.stroke(r);
    }
    c.globalAlpha = 1;
    return r;
  };
  // A side of a box. While it is still a sketch, it rubs out the lines behind it and lets the photo show through.
  const side = (q, fill) => {
    if (!intro) return face(q, fill);
    const r = path(q);
    c.globalCompositeOperation = "destination-out";
    c.fillStyle = "#000000";
    c.fill(r);
    c.globalCompositeOperation = "source-over";
    c.fillStyle = fill;
    c.globalAlpha = solid;
    c.fill(r);
    c.globalAlpha = 1;
    c.strokeStyle = ink;
    c.lineWidth = (small ? 0.66 : 1.1) * m + 1.8 * k;
    if (intro.ink < 1) {
      const long = q.reduce((a, p, i) => a + Math.hypot(...p.map((v, j) => v - q[(i + 1) % q.length][j])), 0);
      c.setLineDash([long * intro.ink, long]);
    }
    if (intro.ink > 0) c.stroke(r);
    c.setLineDash([]);
    return r;
  };
  const quad = (u, v, z0, z1) => [P(u, z0), P(v, z0), P(v, z1), P(u, z1)];
  const lines = (u, v, z0, z1, n, o, w) => {
    c.beginPath();
    for (let i = 1; i < n; i++) {
      const q = L(u, v, i / n);
      c.moveTo(...P(q, z0));
      c.lineTo(...P(q, z1));
    }
    c.globalAlpha = o * detail;
    c.lineWidth = w;
    c.strokeStyle = ink;
    c.stroke();
    c.globalAlpha = 1;
  };
  const plan = (b) => [
    [b.sw, -b.s],
    [b.se, -b.s],
    [73, 0],
    [b.ne, b.n],
    [b.nw, b.n],
    [0, 0],
  ];
  const shift = (q, x, y) => q.map((p) => [p[0] + x, p[1] + y]);
  // ground
  c.fillStyle = K.ground;
  c.globalAlpha = detail;
  c.fill(path(shift(plan(B[5]), 10, 12).map((p) => P(p, 0))));
  c.globalAlpha = 1;
  const hits = [],
    lab = [];
  // Boxes below the eye are drawn from the ground up, then those above it from the top down, so each one
  // covers what is behind it. The model is seen from above, so there it is always from the ground up.
  const base = (i) => B[i].z + cur.lift[i] * m;
  const order = [5, 4, 3, 2, 1, 0].filter((i) => base(i) + B[i].h <= eye);
  order.push(...[0, 1, 2, 3, 4, 5].filter((i) => base(i) + B[i].h > eye));
  for (const i of order) {
    const b = B[i],
      z0 = base(i),
      z1 = z0 + b.h,
      pl = plan(b),
      lit = cur.lit[i],
      hit = new Path2D();
    // In the photo the low wing stands in front of the lowest box. Its hidden part appears as the sketch lifts off.
    const hidden = intro && i === 5 && m < 0.5;
    if (hidden) {
      const edge = intro.x + shot * SHOT.wing;
      c.save();
      c.beginPath();
      c.rect(edge - 4000, -4000, 4000 + 1500 * (m * 2) ** 2, 8000);
      c.clip();
    }
    const glass = rgb(mix(hex(K.glass), dusk ? [255, 214, 120] : [255, 196, 84], lit));
    for (let k = 0; k < 6; k++) {
      const u = pl[k],
        v = pl[(k + 1) % 6],
        nx = v[1] - u[1],
        ny = u[0] - v[0],
        nl = Math.hypot(nx, ny),
        wallAt = quad(u, v, z0, z1);
      if (turn(wallAt) > -0.01) continue;
      const lum = Math.max(0, Math.min(1, 0.55 + (0.45 * (nx * 0.35 - ny * 0.9)) / nl)),
        wall = rgb(mix(K.lo, K.hi, lum));
      hit.addPath(side(wallAt, wall));
      const end = k === 0 || k === 3,
        n = small ? 6 : 12;
      if (end) {
        const framed = k === 0 ? b.fs : b.fn;
        if (k === 0 && b.base) {
          const m = [L(u, v, 0.08), L(u, v, 0.95)];
          face(quad(...m, z0 + 15, z0 + 29), glass, 0.8);
          lines(...m, z0 + 15, z0 + 29, n, 0.55, 0.7);
          face(quad(L(u, v, 0.54), L(u, v, 0.81), z0, z0 + 9), rgb(mix(K.lo, K.hi, lum * 0.6)), 0.7);
        } else if (k === 3 && !framed) {
          const m = [L(u, v, 0.03), L(u, v, 0.97)];
          face(quad(...m, z0, z1), glass, 0.8);
          lines(...m, z0, z1, n, 0.55, 0.7);
        } else if (framed) {
          const e = 2,
            t = e / nl,
            o = [L(u, v, t), L(u, v, 1 - t)],
            hole = quad(...o, z0 + e, z1 - e),
            back = 6,
            inn = k === 0 ? 1 : -1,
            g = o.map((p) => [p[0], p[1] + inn * back]);
          c.save();
          c.clip(path(hole));
          face(hole, rgb(mix(K.lo, K.hi, 0.25)), 0);
          face([P(o[0], z0 + e), P(o[1], z0 + e), P(g[1], z0 + e), P(g[0], z0 + e)], K.top, 0.6);
          face(quad(...g, z0 + e, z1 - e), glass, 0.8);
          lines(...g, z0 + e, z1 - e, n, 0.55, 0.7);
          if (b.h > 25) {
            const zm = (z0 + z1) / 2;
            face(quad(...g, zm - 2, zm + 2), rgb(K.lo), 0.5, 0.6 * detail);
          }
          c.restore();
          c.strokeStyle = ink;
          c.lineWidth = 0.8;
          c.globalAlpha = detail;
          c.stroke(path(hole));
          c.globalAlpha = 1;
        } else {
          face(quad(u, v, z0, z1), glass);
          lines(u, v, z0, z1, n, 0.55, 0.7);
        }
      } else {
        const south = k === 1 || k === 5,
          S = k === 1 || k === 4 ? [u, v] : [v, u];
        if (south) {
          // from the south corner back to the fold: glass return, then ribbed zinc
          let t = 0;
          if (b.g) {
            t = 1 - b.g / b.s;
            const q = L(S[0], S[1], t);
            face(quad(S[0], q, z0, z1), glass, 0.9);
            lines(S[0], q, z0, z1, 3, 0.55, 0.7);
          }
          if (!b.base && !small) lines(L(S[0], S[1], t), S[1], z0, z1, Math.round(((1 - t) * b.s) / 2.6), K.rib, 0.7);
        } else if (i === 0) {
          const A = k === 2 ? u : v,
            Z = k === 2 ? v : u;
          face(quad(L(A, Z, 0.66), L(A, Z, 0.81), z0, z1), !dusk ? "#dfe3ea" : rgb(mix(K.lo, [20, 30, 50], 0.45)), 0.7);
        }
      }
    }
    const top = pl.map((p) => P(p, z1));
    if (z1 < eye) hit.addPath(side(top, K.top));
    if (z0 > eye) side(pl.map((p) => P(p, z0)), rgb(mix(K.lo, [20, 30, 50], 0.15)));
    if (i && K.shade && z1 < eye) {
      const up = B[i - 1],
        gap = base(i - 1) - z1;
      c.save();
      c.clip(path(top));
      c.fillStyle = `rgba(10,23,48,${detail * K.shade * (1 - Math.min(gap, 40) / 70)})`;
      c.fill(path(shift(plan(up), 5 + gap * 0.3, 7 + gap * 0.3).map((p) => P(p, z1))));
      c.restore();
    }
    hits.push([i, hit]);
    if (lit > 0.5 && z1 < eye) {
      c.strokeStyle = dusk ? "#ffe2a0" : K.ink;
      c.lineWidth = small ? 1.2 : 2;
      c.globalAlpha = detail;
      c.stroke(path(top));
      c.globalAlpha = 1;
    }
    if (hidden) c.restore();
    const mid = (z0 + z1) / 2;
    lab[i] = [Math.min(...pl.map((p) => P(p, mid)[0])), P([36, 0], mid)[1] + 7];
  }
  // The names, flat, just left of their boxes and clear of the boxes above and below.
  if (names > 0) {
    c.globalAlpha = names * clamp(m * 20 - 19, 0, 1);
    c.font = `800 ${W > 300 ? 19 : 16}px ${FONT}`;
    c.textAlign = "right";
    c.textBaseline = "middle";
    const N = LOOKS[back ? (isDark(back) ? "dusk" : "line") : dusk ? "dusk" : "line"];
    lab.forEach(([, y], i) => {
      const w = c.measureText(items[i][0]).width;
      const x = Math.max(Math.min(...lab.slice(Math.max(0, i - 1), i + 2).map((q) => q[0])) - 6, w + 3);
      if (back) {
        c.strokeStyle = c.shadowColor = back;
        c.lineWidth = 4;
        c.shadowBlur = 8;
        c.strokeText(items[i][0], x, y + 1);
        c.strokeText(items[i][0], x, y + 1);
        c.shadowBlur = 0;
      }
      c.fillStyle = i === act ? N.on : N.name;
      c.fillText(items[i][0], x, y + 1);
      const area = new Path2D();
      area.rect(x - w - 3, y - 11, w + 8, 22);
      hits.push([i, area, true]);
    });
    c.globalAlpha = 1;
  }
  return hits;
}

const TOP = 72; // just under the menu bar
const CONTENT = 1072; // the width of the page's text column
const SLIDE = 0.3; // seconds to slide in or out at the edge, on narrow windows
const STAY = 260; // pixels of scrolling down before it slides out there

function startTower(root, items) {
  const cv = root.querySelector("canvas"),
    now = root.querySelector(".tower-now"),
    c = cv.getContext("2d");
  const photo = document.querySelector(".about-figure img"),
    parts = [...document.querySelectorAll(".hero, .section, .footer")],
    secs = items.map(([, id]) => document.getElementById(id));
  if (!c || !photo || secs.includes(null)) return undefined;
  const still = window.matchMedia("(prefers-reduced-motion: reduce)"),
    html = document.documentElement;
  const cur = { yaw: 1, pitch: 0.42, go: 0, e: 0, show: 1, lift: B.map(() => 0), lit: B.map(() => 0) };
  let hits = [],
    act = -1,
    hover = -1,
    drag = null,
    vel = 0,
    first = true,
    drawn = 0, // how much of the sketch is drawn over the photo
    open = false,
    down = 0, // pixels scrolled down since it arrived or the reader last scrolled up
    lastY = window.scrollY,
    openedAt = 0,
    raf = 0,
    last = 0;

  const tick = (time) => {
    raf = 0;
    const dt = clamp((time - last) / 1000, 0.001, 0.05);
    last = time;
    const vw = document.documentElement.clientWidth,
      vh = window.innerHeight,
      pic = photo.getBoundingClientRect();
    let moving = false;
    const ease = (o, k, v, speed = 7) => {
      const d = v - o[k];
      if (Math.abs(d) > 0.002 && !still.matches) {
        o[k] += d * (1 - Math.exp(-dt * speed));
        moving = true;
      } else o[k] = v;
    };
    // Which section is being read.
    let n = 0;
    secs.forEach((s, i) => {
      if (s.getBoundingClientRect().top <= vh * 0.45) n = i;
    });
    if (vh + window.scrollY >= document.documentElement.scrollHeight - 4) n = secs.length - 1;
    if (n !== act) {
      act = n;
      now.textContent = items[n][0];
    }
    // Once per visit: when the tower in the photo is in view, the sketch is drawn over it, and as soon as it is done it
    // travels to the corner and stays there. go is how far along that trip it is. Scrolling past the photo starts the trip
    // at once. When the page opens below the photo, or with reduced motion, the small model is simply there.
    const phone = vw <= 800,
      room = (vw - CONTENT) / 2;
    if (cur.go < 1) {
      const seen = photo.complete && (pic.top + pic.bottom) / 2 < vh * 0.75 && pic.top > TOP - pic.height * 0.1,
        past = pic.top + pic.height * 0.2 < TOP;
      if ((past && first) || ((past || seen) && still.matches)) cur.go = drawn = 1;
      else if (past) drawn = 1;
      if (cur.go < 1 && drawn === 1) cur.go = Math.min(1, cur.go + dt / GLIDE);
      else if (drawn < 1 && (drawn || seen)) drawn = Math.min(1, drawn + dt / DRAW);
      if (drawn) moving = true;
      open = false;
      down = 0;
    }
    // With no empty margin to sit in, the small one covers some text, so there it slides out of the window while the
    // reader scrolls on, and back in when they scroll up.
    const shown = cur.go < 1 || room >= 100 || down < STAY || open ? 1 : 0;
    if (first || still.matches) cur.show = shown;
    else if (cur.show !== shown) {
      cur.show = clamp(cur.show + Math.sign(shown - cur.show) * (dt / SLIDE), 0, 1);
      moving = true;
    }
    first = false;
    ease(cur, "e", open && cur.go === 1 ? 1 : 0, 12);
    B.forEach((_, i) => {
      ease(cur.lift, i, i < act ? 26 : i === act ? 13 : 0);
      ease(cur.lit, i, i === act ? 1 : i === hover ? 0.5 : 0);
    });
    if (!drag && Math.abs(vel) > 0.0005 && !still.matches) {
      cur.yaw += vel;
      vel *= Math.exp(-dt * 3.5);
      moving = true;
    }

    // The small tower's place in the corner of the window.
    const landed = cur.go === 1,
      m = cur.go * cur.go * (3 - 2 * cur.go),
      mw = phone ? 80 : clamp(room - 20, 80, 96),
      mh = mw * 1.375,
      w = mw + cur.e * (258 - mw),
      h = mh + cur.e * (280 - mh),
      margin = Math.max(phone ? 8 : 12, (room - mw) / 2),
      x = vw - margin - w + (1 - cur.show) * (w + margin + 20),
      y = vh - 44 - h;
    // The canvas covers the tower in the photo at first, then the way to the corner, then only the corner. On the photo
    // it scrolls with the page.
    const far = Math.max(pic.top, -pic.height * 0.75);
    let box = [x, y, x + w, y + h];
    if (!landed) {
      const shot = [pic.left + pic.width * 0.24, far, pic.left + pic.width * 0.77, far + pic.height];
      box = cur.go
        ? [Math.min(shot[0], x), Math.max(0, Math.min(shot[1], y)), Math.min(vw, Math.max(shot[2], x + w)), vh]
        : shot;
    }
    const [left, above] = box,
      wide = box[2] - left,
      tall = box[3] - above,
      resting = cur.go === 0,
      d = Math.min(2, window.devicePixelRatio || 1);
    root.style.position = resting ? "absolute" : "fixed";
    root.style.transform = resting
      ? `translate(${left + window.scrollX}px, ${pic.top + window.scrollY}px)`
      : `translate(${left}px, ${above}px)`;
    root.style.width = `${wide}px`;
    root.style.height = `${tall}px`;
    root.style.visibility = cur.show ? "" : "hidden";
    root.style.pointerEvents = landed && shown ? "" : "none";
    now.style.opacity = landed ? 1 - cur.e : 0;
    // The colour of the section behind the small tower's text, for its soft edge.
    let back = null;
    if (landed) {
      const line = vh - 32 - cur.e * 150;
      const part = parts.find((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= line && r.bottom > line;
      });
      back = part ? getComputedStyle(part).backgroundColor : "";
      if (!/^rgb\(/.test(back)) back = getComputedStyle(document.body).backgroundColor;
      now.style.setProperty("--halo", back);
      now.classList.toggle("tower-now-light", isDark(back));
    }
    if (cv.width !== Math.round(wide * d) || cv.height !== Math.round(tall * d)) {
      cv.width = Math.round(wide * d);
      cv.height = Math.round(tall * d);
    }
    c.setTransform(d, 0, 0, d, 0, 0);
    c.clearRect(0, 0, wide, tall);
    const dusk = html.dataset.theme === "dark";
    if (landed) hits = drawTower(c, w, h, cur, act, items, dusk, null, back);
    else {
      c.translate(x - left, y - above);
      // Drawn in two parts, over the photo and off it, because the lines need a different colour on each.
      const spot = { x: pic.left - x, y: far - y, width: pic.width, ink: drawn, m };
      for (const over of cur.go ? [true, false] : [true]) {
        const part = new Path2D();
        part.rect(spot.x, pic.top - y, pic.width, pic.height);
        if (!over) part.rect(-4000, -4000, 8000, 8000);
        c.save();
        c.clip(part, "evenodd");
        drawTower(c, w, h, cur, act, items, dusk, { ...spot, over });
        c.restore();
      }
      hits = [];
    }
    if (moving) wake();
  };
  const wake = () => {
    if (!raf) raf = requestAnimationFrame(tick);
  };

  const at = (e) => {
    const r = cv.getBoundingClientRect(),
      d = cv.width / r.width;
    for (let k = hits.length - 1; k >= 0; k--)
      if (c.isPointInPath(hits[k][1], (e.clientX - r.left) * d, (e.clientY - r.top) * d)) return hits[k];
    return null;
  };
  const setOpen = (o) => {
    if (o && !open) openedAt = performance.now();
    open = o;
    wake();
  };
  const on = (el, type, fn, opts) => {
    el.addEventListener(type, fn, opts);
    off.push(() => el.removeEventListener(type, fn, opts));
  };
  const off = [];
  on(root, "pointerenter", () => setOpen(true));
  on(root, "pointerleave", (e) => {
    hover = -1;
    if (e.pointerType !== "touch" && !drag) setOpen(false);
    wake();
  });
  // On a touch screen it stays open until a tap somewhere else.
  on(window, "pointerdown", (e) => {
    if (!root.contains(e.target)) setOpen(false);
  });
  on(cv, "pointerdown", (e) => {
    if (e.button) return;
    drag = { x: e.clientX, y: e.clientY, moved: 0 };
    vel = 0;
    cv.setPointerCapture(e.pointerId);
  });
  on(cv, "pointermove", (e) => {
    if (!drag) {
      const hit = at(e);
      hover = hit ? hit[0] : -1;
      cv.style.cursor = hit && hit[2] ? "pointer" : "";
      return wake();
    }
    const dx = e.clientX - drag.x,
      dy = e.clientY - drag.y;
    drag.x = e.clientX;
    drag.y = e.clientY;
    drag.moved += Math.abs(dx) + Math.abs(dy);
    if (drag.moved <= 5) return undefined;
    cv.style.cursor = "grabbing";
    vel = -dx * 0.009;
    cur.yaw += vel;
    cur.pitch = clamp(cur.pitch + dy * 0.005, 0.12, 0.65);
    drag.time = performance.now();
    return wake();
  });
  on(cv, "pointerup", (e) => {
    const was = drag,
      hit = at(e);
    drag = null;
    cv.style.cursor = "";
    if (!was) return;
    // Holding still before letting go stops the spin.
    if (was.moved > 5) {
      if (performance.now() - was.time > 80) vel = 0;
    } else if (hit && !(e.pointerType === "touch" && cur.go === 1 && performance.now() - openedAt < 400)) {
      secs[hit[0]].scrollIntoView();
      if (e.pointerType === "touch") setOpen(false);
    }
    const r = root.getBoundingClientRect();
    if (
      e.pointerType !== "touch" &&
      (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
    )
      setOpen(false);
    wake();
  });
  on(cv, "pointercancel", () => {
    drag = null;
    vel = 0;
    cv.style.cursor = "";
  });
  on(
    window,
    "scroll",
    () => {
      const dy = window.scrollY - lastY;
      if (Math.abs(dy) > 6) {
        down = dy < 0 ? 0 : down + dy;
        lastY = window.scrollY;
      }
      wake();
    },
    { passive: true },
  );
  on(window, "resize", wake);
  const theme = new MutationObserver(wake);
  theme.observe(html, { attributeFilter: ["data-theme"] });
  const ro = new ResizeObserver(wake);
  ro.observe(document.body);
  ro.observe(photo);
  on(photo, "load", wake);
  if (document.fonts) document.fonts.load(`800 19px ${FONT}`).then(wake, wake);
  tick(performance.now());
  return () => {
    cancelAnimationFrame(raf);
    raf = -1;
    ro.disconnect();
    theme.disconnect();
    off.forEach((f) => f());
  };
}

// items: [name, section id], top box first. There are six boxes, so it takes six.
const TowerMenu = ({ items }) => {
  const root = useRef(null);
  useEffect(() => startTower(root.current, items), [items]);
  return (
    <div ref={root} className="tower" aria-hidden="true">
      <canvas />
      <span className="tower-now" />
    </div>
  );
};

export default TowerMenu;
