// Promptbook: library, prompt sheet, about-you form, starter kits and writing guide.
{
const P = window.PROMPTS || [], build = window.buildPrompt, TAIL = window.REMIX_TAIL || "";
const CATS = ["All", "Portfolio", "Websites", "Games", "3D", "Study tools", "Fun toys"];
const LV = ["Any level", "Starter", "Level up", "Boss"];
const $ = (i) => document.getElementById(i);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const RX = /\[([A-Z]+)(?:=([^\]]+))?\]/g;

// ---------- the student's details ----------
const vals = () => ({
  NAME: $("f-name").value.trim() || "Aarav",
  CLASS: $("f-cls").value,
  HOBBIES: $("f-hob").value.trim() || "cricket, sketching, coding",
  DREAM: $("f-dream").value.trim() || "game designer",
  THEME: $("f-theme").value.trim() || "space"
});
const fill = (p, v) => p.replace(RX, (m, k, d) => v[k] ?? d ?? m);
const fillHtml = (p, v) => esc(p).replace(RX, (m, k, d) => "<mark>" + esc(v[k] ?? d ?? m) + "</mark>");
const full = (x) => fill(build(x), vals());

// ---------- copying ----------
function copy(txt, btn, label) {
  const done = () => {
    if (!btn) return;
    const lab = btn.querySelector(".label") || btn;
    const old = lab.textContent;
    btn.classList.add("done"); lab.textContent = label || "Copied";
    setTimeout(() => { btn.classList.remove("done"); lab.textContent = old; }, 1600);
  };
  try { navigator.clipboard.writeText(txt).then(done, () => fallback(txt, done)); } catch (e) { fallback(txt, done); }
}
function fallback(txt, done) {
  const t = document.createElement("textarea"); t.value = txt; t.style.position = "fixed"; t.style.opacity = "0";
  document.body.appendChild(t); t.select();
  try { document.execCommand("copy"); done(); } catch (e) {}
  t.remove();
}

// ---------- counts used in more than one place (computed once, so they always agree) ----------
const N = P.length, NC = CATS.length - 1;
$("sP").textContent = N; $("sC").textContent = NC;
const avg = (f) => (P.reduce((a, x) => a + f(x), 0) / N);
const hexCount = (x) => (x.col.match(/#[0-9A-Fa-f]{6}/g) || []).length;
const ruleCount = (x) => 1 + (x.tx ? x.tx.length : 0) + window.PROMPT_RULES.common.length;

// ---------- the argument: six parts ----------
const PARTS = [
  ["Role", "Who the AI should be. A senior designer makes better choices than nobody in particular.", "sets the bar"],
  ["Goal", "One sentence about what to build and for whom.", "keeps focus"],
  ["Features", "A numbered list, so the AI ticks each one off instead of skipping some.", "nothing missed"],
  ["Design", "A named style, exact colour codes and named fonts, plus what to avoid.", "no generic look"],
  ["Rules", "One file, works on phones, no image files, accessible.", "runs anywhere"],
  ["Checks", "What the AI must test before it hands over the code.", "fewer bugs"]
];
$("parts").innerHTML = PARTS.map(([l, d, v]) => `<div class="row"><span class="label blue">${l}</span><p>${d}</p><span class="val label">${v}</span></div>`).join("");

// ---------- writing guide: averages from the library ----------
const MEAS = [
  ["Role", "One line naming an expert.", "1 line"],
  ["Goal", "One sentence with your name and details filled in.", "1 sentence"],
  ["Features", "Numbered things the result must do.", avg((x) => x.f.length).toFixed(1) + " items"],
  ["Design", "Exact colour codes in the palette.", avg(hexCount).toFixed(1) + " colours"],
  ["Rules", "Technical rules the code must follow.", avg(ruleCount).toFixed(1) + " rules"],
  ["Checks", "Tests the AI runs before finishing.", avg((x) => x.ck.length + 1).toFixed(1) + " checks"]
];
$("measures").innerHTML = MEAS.map(([l, d, v]) => `<div class="row"><span class="label blue">${l}</span><p>${d}</p><span class="val">${v}</span></div>`).join("");

const PU = [
  "Before you write any code, ask me 3 questions about what I want.",
  "First show me a short plan as a numbered list. Wait for my OK before coding.",
  "Make it work perfectly on phones: touch controls, nothing cut off at 375px wide.",
  "Add subtle, smooth animations and hover effects, but respect prefers-reduced-motion.",
  "Explain how the code works like I'm in Class 9, in 5 short points.",
  "It's broken. Here is exactly what happens: … Find the bug, explain it in one line, and give me the full fixed code.",
  "Review your own code for bugs and accessibility problems, then fix them."
];
const ST = [
  ["Neo-brutalism", "thick black borders, hard offset shadows, flat bold colours, chunky type"],
  ["Glassmorphism", "frosted translucent panels, soft blur, light borders over a colourful background"],
  ["Retro 8-bit", "pixel fonts, a limited palette, chunky pixels, scanlines"],
  ["Swiss minimal", "a strict grid, big sans-serif type, lots of white space, one red accent"],
  ["Editorial magazine", "large serif headlines, columns, pull quotes, refined spacing"],
  ["Warm stationery", "paper-coloured ground, a serif for headings, a typewriter font for labels, one ink blue for lines"],
  ["Claymorphism", "soft rounded 3D-looking shapes, pastel colours, inner and outer shadows"],
  ["Cyberpunk", "dark city mood, glitch effects, electric cyan and magenta, angular shapes"],
  ["Paper cut-out", "layered paper shapes with soft shadows, textured, handmade feel"],
  ["Y2K", "chrome, bubbly shapes, stars and sparkles, playful early-2000s web"]
];
$("pu").innerHTML = PU.map((p, i) => `<button class="copyrow" data-p="${i}"><span class="k">${esc(p)}</span><span class="label">Copy</span></button>`).join("");
$("styles").innerHTML = ST.map((s, i) => `<button class="copyrow" data-s="${i}"><span class="k"><b>${esc(s[0])}</b> · ${esc(s[1])}</span><span class="label">Copy</span></button>`).join("");
$("pu").addEventListener("click", (e) => { const b = e.target.closest("[data-p]"); if (b) copy(PU[+b.dataset.p], b, "Copied"); });
$("styles").addEventListener("click", (e) => { const b = e.target.closest("[data-s]"); if (b) { const s = ST[+b.dataset.s]; copy(`Style: ${s[0]} (${s[1]}).`, b, "Copied"); } });

// ---------- library ----------
const KITS = [
  { id: "first", t: "My first portfolio", l: "Starter", d: "A clean one-page site with a typing tagline, hobby cards, a fun fact button and dark mode.", e: [["script.js", "Change the ME details at the top"], ["style.css", "Change --main to your favourite colour"], ["script.js", "Add your own lines to the facts list"]] },
  { id: "retro", t: "Retro game menu", l: "Level up", d: "An 8-bit start screen. Arrow keys or a tap open About, Levels and Final Boss, with real beep sounds.", e: [["style.css", "Change the colours in :root"], ["script.js", "Change the beep numbers to make new sounds"], ["index.html", "Add a fourth menu item, then add it to screens in script.js"]] },
  { id: "card", t: "3D tilting name card", l: "Level up", d: "A glossy card that tilts in 3D as you move, with a moving shine. Tap it to flip and see your hobbies.", e: [["style.css", "Change --a and --b for new card colours"], ["script.js", "Change 25 to make the tilt stronger or softer"], ["index.html", "Add a line to the back of the card"]] },
  { id: "space", t: "Space journey", l: "Boss", d: "A real 3D scene made with Three.js. Scroll to fly past three planets, each one a section of your portfolio.", e: [["script.js", "Change each planet's color and size"], ["script.js", "Add a fourth planet to the planets list"], ["script.js", "Change the star count from 4000"]] },
  { id: "book", t: "Storybook", l: "Starter", d: "Your life story as a book whose pages turn when you press the arrows, with hand-drawn doodles.", e: [["script.js", "Change the page text in the pages list"], ["script.js", "Add a new page object to make the book longer"], ["style.css", "Change --cover for a new book colour"]] }
];
KITS.forEach((k, i) => { if (P[i]) P[i].k = k.id; });

let cat = "All", lv = "Any level";
const count = (c) => (c === "All" ? N : P.filter((x) => x.c === c).length);
$("cats").innerHTML = CATS.map((c) => `<button aria-pressed="${c === cat}" data-c="${esc(c)}">${esc(c)}<sup>${count(c)}</sup></button>`).join("");
$("lvls").innerHTML = LV.map((c) => `<button aria-pressed="${c === lv}" data-l="${esc(c)}">${esc(c)}</button>`).join("");
function shown() {
  const q = $("q").value.trim().toLowerCase();
  return P.filter((x) => (cat === "All" || x.c === cat) && (lv === "Any level" || x.l === lv) &&
    (!q || (x.t + " " + x.goal + " " + x.c + " " + x.style).toLowerCase().includes(q)));
}
function render() {
  const v = vals(), s = shown();
  $("list").innerHTML = s.length ? s.map((x) => {
    const i = P.indexOf(x);
    return `<article class="item"><div class="meta"><span class="label blue">${esc(x.c)}</span><span class="num">${esc(x.l)} · Nº ${String(i + 1).padStart(2, "0")}</span></div>
      <div><h3>${esc(x.t)}</h3><p>${esc(fill(x.goal, v))}</p></div>
      <div class="acts"><button class="btn" data-c="${i}"><span class="label">Copy</span></button><button class="btn line" data-o="${i}"><span class="label">Open</span></button></div></article>`;
  }).join("") : '<p class="empty">No prompts match. Try another word or category.</p>';
}
$("cats").addEventListener("click", (e) => { const b = e.target.closest("[data-c]"); if (!b) return; cat = b.dataset.c; $("cats").querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b)); render(); });
$("lvls").addEventListener("click", (e) => { const b = e.target.closest("[data-l]"); if (!b) return; lv = b.dataset.l; $("lvls").querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b)); render(); });
$("list").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.c !== undefined) copy(full(P[+b.dataset.c]), b, "Copied");
  else if (b.dataset.o !== undefined) openSheet(+b.dataset.o);
});

// ---------- prompt sheet ----------
let cur = null, lastFocus = null;
function openSheet(i) {
  cur = P[i]; lastFocus = document.activeElement; const v = vals();
  $("mmeta").textContent = `${cur.c} · ${cur.l} · Nº ${String(i + 1).padStart(2, "0")}`;
  $("mtitle").textContent = cur.t;
  $("mbody").innerHTML = build(cur).split("\n\n").map((blk) => {
    const n = blk.indexOf("\n");
    return `<div class="sec"><span class="label blue">${esc(blk.slice(0, n))}</span><div class="txt">${fillHtml(blk.slice(n + 1), v)}</div></div>`;
  }).join("");
  $("mremix").innerHTML = cur.r.map((r, j) => `<button data-r="${j}"><span>${esc(r)}</span><span class="label">Copy</span></button>`).join("");
  $("mkit").hidden = !cur.k;
  $("modal").classList.add("open"); $("modal").setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden"; $("mclose").focus();
}
function closeSheet() {
  $("modal").classList.remove("open"); $("modal").setAttribute("aria-hidden", "true");
  document.body.style.overflow = ""; if (lastFocus) lastFocus.focus();
}
$("mclose").addEventListener("click", closeSheet);
$("modal").addEventListener("click", (e) => { if (e.target === $("modal")) closeSheet(); });
$("mcopy").addEventListener("click", () => copy(full(cur), $("mcopy"), "Copied"));
$("mremix").addEventListener("click", (e) => { const b = e.target.closest("[data-r]"); if (b) copy(fill(cur.r[+b.dataset.r] + "." + TAIL, vals()), b, "Copied"); });
$("mkit").addEventListener("click", () => { closeSheet(); showKit(cur.k); $("kits").scrollIntoView({ behavior: "smooth" }); });

// ---------- starter kits ----------
let kit = KITS[0], DL = null;
$("ktabs").innerHTML = KITS.map((k) => `<button aria-pressed="false" data-kt="${k.id}">${esc(k.t)}</button>`).join("");
function showKit(id) {
  kit = KITS.find((k) => k.id === id) || KITS[0];
  $("ktabs").querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.kt === kit.id));
  $("kframe").src = `kits/${kit.id}/index.html`;
  $("kurl").textContent = `${kit.id}-portfolio / index.html`;
  $("ktitle").textContent = kit.t; $("klvl").textContent = kit.l; $("kdesc").textContent = kit.d;
  $("kedit").innerHTML = kit.e.map(([f, d]) => `<div class="row"><span class="label blue">${esc(f)}</span><p>${esc(d)}</p><span class="val"></span></div>`).join("");
  $("kmsg").textContent = "";
}
$("ktabs").addEventListener("click", (e) => { const b = e.target.closest("[data-kt]"); if (b) showKit(b.dataset.kt); });

// Expand: a full-size view with its own Close button (never navigates away from the page)
$("kbig").addEventListener("click", () => {
  $("bigframe").src = `kits/${kit.id}/index.html`; $("bigname").textContent = kit.t;
  $("big").classList.add("open"); $("big").setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden"; $("bigclose").focus();
});
function closeBig() { $("big").classList.remove("open"); $("big").setAttribute("aria-hidden", "true"); $("bigframe").src = "about:blank"; document.body.style.overflow = ""; $("kbig").focus(); }
$("bigclose").addEventListener("click", closeBig);
addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if ($("big").classList.contains("open")) closeBig();
  else if ($("modal").classList.contains("open")) closeSheet();
});

const cache = {};
async function getFile(f) {
  const u = `kits/${kit.id}/${f}`;
  if (!cache[u]) { const r = await fetch(u); if (!r.ok) throw new Error("load"); cache[u] = await r.text(); }
  return cache[u];
}
function personal(js) {
  const v = vals(), me = { name: v.NAME, cls: v.CLASS, hobbies: v.HOBBIES.split(",").map((s) => s.trim()).filter(Boolean).slice(0, 6), dream: v.DREAM, theme: v.THEME };
  if (!me.hobbies.length) me.hobbies = ["Cricket", "Sketching", "Coding"];
  return js.replace(/\/\* ME-START \*\/[\s\S]*?\/\* ME-END \*\//, () => "/* ME-START */\nconst ME = " + JSON.stringify(me, null, 2) + ";\n/* ME-END */");
}
document.querySelector(".kside .acts").addEventListener("click", async (e) => {
  const b = e.target.closest("[data-f]"); if (!b) return;
  try { let t = await getFile(b.dataset.f); if (b.dataset.f === "script.js") t = personal(t); copy(t, b, "Copied"); }
  catch (err) { $("kmsg").textContent = "Couldn't load that file. Try again."; }
});
async function saveBlob(blob, name) {
  if (DL) { await DL.save({ filename: name, data: blob }); return; }
  const u = URL.createObjectURL(blob), a = document.createElement("a");
  a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(u), 2000);
}
$("kdl").addEventListener("click", async () => {
  const b = $("kdl");
  if (!window.JSZip) { $("kmsg").textContent = "Download isn't available right now. Use the Copy buttons."; return; }
  b.disabled = true; $("kmsg").textContent = "Making your ZIP…";
  try {
    const z = new JSZip(), folder = z.folder(`${kit.id}-portfolio`);
    for (const f of ["index.html", "style.css", "script.js"]) { let t = await getFile(f); if (f === "script.js") t = personal(t); folder.file(f, t); }
    folder.file("README.txt", `${kit.t}\n\n1. Unzip this folder.\n2. Double-click index.html to open your site in a browser.\n3. Open script.js in Notepad or VS Code and change the ME details at the top.\n4. Save, then refresh the browser to see your change.\n\nAsk AI for help: paste a file and say what you want to change, one change at a time.\n`);
    await saveBlob(await z.generateAsync({ type: "blob" }), `${kit.id}-portfolio.zip`);
    $("kmsg").textContent = "Done. Unzip it and open index.html.";
  } catch (err) { $("kmsg").textContent = err && err.code === "declined" ? "Download cancelled." : "Download didn't work here. Use the Copy buttons."; }
  b.disabled = false;
});
// Outside claude.ai (for example on Vercel) a normal browser download works, so show the button.
if (!window.claude) $("kdl").hidden = false;
(async () => { try { const d = await window.claude?.use?.("downloads"); if (d) { DL = d; $("kdl").hidden = false; } } catch (e) {} })();

// ---------- wiring ----------
["f-name", "f-cls", "f-hob", "f-dream", "f-theme", "q"].forEach((id) => $(id).addEventListener("input", render));
$("meform").addEventListener("submit", (e) => e.preventDefault());
addEventListener("claude:export", (e) => e.detail.setRows("#list", P.map((x) => ({ Category: x.c, Level: x.l, Title: x.t, Prompt: full(x), "Remix ideas": x.r.join("; ") }))));
window.PB = { P, build };
showKit("first"); render();
}
