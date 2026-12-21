// Promptbook motion: the self-drawing demonstration, the travelling card,
// the spread wordmarks and one-time entry reveals.
// Scroll-bound effects (card, hero wordmark) play in reverse when scrolling up.
// Entry reveals fire once. Everything is skipped under prefers-reduced-motion.
{
const $ = (i) => document.getElementById(i);
const MOTION = document.documentElement.classList.contains("motion");
const { P, build } = window.PB || { P: window.PROMPTS || [], build: window.buildPrompt };
const ease = (t) => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// ---------- demonstration: one path, redrawn for each variant ----------
const byTitle = (t) => P.find((x) => x.t === t) || P[0];
const VARIANTS = [
  { name: "Portfolio", p: byTitle("My first portfolio"), w: 2,
    d: "M20 20H580V340H20Z M20 60H580 M40 40h44 M470 40h90 M60 112h270 M60 146h210 M60 190h120v28H60Z M60 250h150v70H60Z M225 250h150v70H225Z M390 250h150v70H390Z M410 150a60 60 0 1 0 120 0a60 60 0 1 0 -120 0" },
  { name: "Website", p: byTitle("School fest landing page"), w: 2.5,
    d: "M20 20H580V340H20Z M20 60H580 M60 104h340 M60 136h220 M60 176h64v52H60Z M138 176h64v52h-64Z M216 176h64v52h-64Z M294 176h64v52h-64Z M60 258h150v62H60Z M225 258h150v62H225Z M390 258h150v62H390Z" },
  { name: "Game", p: byTitle("Catch the samosas"), w: 3,
    d: "M20 20H580V340H20Z M20 300H580 M250 300v-18h100v18 M120 70l18 34h-36Z M300 130l18 34h-36Z M460 90l18 34h-36Z M200 200c10-14 24-14 30 0c6 14-20 24-30 0Z M48 44h60 M500 44h52" },
  { name: "3D scene", p: byTitle("Solar system you can explore"), w: 1.6,
    d: "M266 180a34 34 0 1 0 68 0a34 34 0 1 0 -68 0 M180 180a120 50 0 1 0 240 0a120 50 0 1 0 -240 0 M80 180a220 110 0 1 0 440 0a220 110 0 1 0 -440 0 M410 152a10 10 0 1 0 20 0a10 10 0 1 0 -20 0 M110 232a14 14 0 1 0 28 0a14 14 0 1 0 -28 0 M480 120a8 8 0 1 0 16 0a8 8 0 1 0 -16 0" }
];
const path = $("draw");
let vi = 0, drawn = false;
function facts(v) {
  const words = build(v.p).split(/\s+/).length;
  $("facts").innerHTML = [["Features", v.p.f.length], ["Checks", v.p.ck.length + 1], ["Words", words]]
    .map(([l, n]) => `<div><span class="label">${l}</span><b>${n}</b></div>`).join("");
  $("dName").textContent = v.p.t; $("dType").textContent = v.name;
}
function drawPath(animate) {
  const v = VARIANTS[vi];
  path.setAttribute("d", v.d);
  path.style.strokeWidth = v.w;
  const len = path.getTotalLength();
  path.style.transition = "none";
  path.style.strokeDasharray = len;
  path.style.strokeDashoffset = animate && MOTION ? len : 0;
  if (animate && MOTION) {
    path.getBoundingClientRect(); // apply the starting offset before transitioning
    path.style.transition = "stroke-dashoffset 2s cubic-bezier(.45,.05,.25,1)";
    path.style.strokeDashoffset = 0;
  }
  facts(v);
}
$("variants").innerHTML = VARIANTS.map((v, i) => `<button aria-pressed="${i === 0}" data-v="${i}">${v.name}</button>`).join("");
$("variants").addEventListener("click", (e) => {
  const b = e.target.closest("[data-v]"); if (!b) return;
  vi = +b.dataset.v;
  $("variants").querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
  drawPath(true);
});
drawPath(false);
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((es) => { if (es[0].isIntersecting && !drawn) { drawn = true; drawPath(true); io.disconnect(); } }, { threshold: .35 });
  io.observe(path.closest(".panel"));
}

// ---------- spread wordmarks ----------
const WORD = "Promptbook";
for (const id of ["spread1", "spread2"]) $(id).innerHTML = [...WORD].map((c) => `<span>${c}</span>`).join("");
const heroLetters = [...$("spread1").children];
if (MOTION) {
  // Reveal the hero wordmark on load, since it is on screen from the start.
  requestAnimationFrame(() => requestAnimationFrame(() => $("spread1").classList.add("on")));
  setTimeout(() => heroLetters.forEach((s) => (s.style.transition = "opacity .9s")), 1100);
  const io2 = new IntersectionObserver((es) => { if (es[0].isIntersecting) { $("spread2").classList.add("on"); io2.disconnect(); } }, { threshold: .2 });
  io2.observe($("spread2"));
} else {
  $("spread1").classList.add("on"); $("spread2").classList.add("on");
}

// ---------- the travelling card ----------
const card = $("traveller");
const SLOTS = [
  { el: $("slot0"), rot: -7, sc: 1 },
  { el: $("slot1"), rot: 4, sc: .86 },
  { el: $("slot2"), rot: -3, sc: .74 }
];
let stops = [];
function measure() {
  const vh = innerHeight, small = innerWidth < 860;
  stops = SLOTS.filter((s) => s.el && s.el.offsetWidth > 0).map((s, i) => {
    const r = s.el.getBoundingClientRect();
    const docY = r.top + scrollY + r.height / 2;
    return { x: r.left + r.width / 2, docY, a: i === 0 ? 0 : docY - vh / 2, rot: s.rot, sc: small ? s.sc * .62 : s.sc };
  });
  for (let i = 1; i < stops.length; i++) stops[i].a = Math.max(stops[i].a, stops[i - 1].a + 1);
}
function frame() {
  if (!MOTION || !stops.length) return;
  const s = scrollY, vh = innerHeight, last = stops[stops.length - 1];
  let x, y, rot, sc, op = 1;
  if (s >= last.a) {
    x = last.x; y = last.docY - s; rot = last.rot; sc = last.sc;
    op = clamp(1 - (s - last.a) / (vh * .55), 0, 1);
  } else {
    let k = 0;
    while (k < stops.length - 2 && s >= stops[k + 1].a) k++;
    const A = stops[k], B = stops[k + 1];
    const t = ease(clamp((s - A.a) / (B.a - A.a), 0, 1));
    x = lerp(A.x, B.x, t); y = lerp(A.docY - s, B.docY - s, t);
    rot = lerp(A.rot, B.rot, t) + Math.sin(t * Math.PI) * 6; sc = lerp(A.sc, B.sc, t);
  }
  card.style.opacity = op;
  card.style.visibility = op <= 0.001 ? "hidden" : "visible";
  card.style.transform = `translate(${x - 150}px, ${y - 100}px) rotate(${rot}deg) scale(${sc})`;
  // Hero wordmark opens from the centre outward and sinks as the hero leaves.
  const p = clamp(s / vh, 0, 1), mid = (heroLetters.length - 1) / 2;
  heroLetters.forEach((el, i) => { el.style.transform = `translate(${(i - mid) * p * innerWidth * .018}px, ${p * 60}px)`; });
}
if (MOTION) {
  let ticking = false;
  const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; frame(); }); } };
  addEventListener("scroll", req, { passive: true });
  addEventListener("resize", () => { measure(); frame(); });
  addEventListener("load", () => { measure(); frame(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { measure(); frame(); });
  measure(); frame();
} else {
  card.style.display = "none";
}

// ---------- entry reveals: fire once, never un-reveal ----------
if (MOTION && "IntersectionObserver" in window) {
  const io3 = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io3.unobserve(e.target); } }), { threshold: .12 });
  document.querySelectorAll(".rv").forEach((el) => io3.observe(el));
} else {
  document.querySelectorAll(".rv").forEach((el) => el.classList.add("in"));
}
}
