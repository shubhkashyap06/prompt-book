// Promptbook: every prompt is a book on a shelf. Open it, copy it.
{
const PRO = (window.PRO_BRIEFS || []);
const ALL = PRO.concat(window.PROMPTS || []);
const build = window.buildPrompt, TAIL = window.REMIX_TAIL || "";
const SHELVES = [
  ["Pro briefs", "Pro design briefs"],
  ["Portfolio", "Portfolios"],
  ["Websites", "Websites"],
  ["Games", "Games"],
  ["3D", "3D worlds"],
  ["Study tools", "Study tools"],
  ["Fun toys", "Fun toys"]
];
const LV = ["Starter", "Level up", "Boss"];
const $ = (i) => document.getElementById(i);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// Sample details used in every prompt. Students change them in the AI chat if they want.
const ME = { NAME: "Shubh", CLASS: "10", HOBBIES: "cricket, sketching, coding", DREAM: "game designer", THEME: "space" };
const fill = (p) => p.replace(/\[([A-Z]+)(?:=([^\]]+))?\]/g, (m, k, d) => ME[k] ?? d ?? m);
const textOf = (x) => (x.raw ? x.raw : fill(build(x)));

// ---------- cover colours from each prompt's own palette ----------
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const lum = (h) => { const [r, g, b] = rgb(h).map((c) => (c <= .03928 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4)); return .2126 * r + .7152 * g + .0722 * b; };
const sat = (h) => { const c = rgb(h), mx = Math.max(...c), mn = Math.min(...c); return mx === 0 ? 0 : (mx - mn) / mx; };
const contrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
function palette(x) {
  let hs = [...new Set((x.col.match(/#[0-9A-Fa-f]{6}/g) || []).map((h) => h.toUpperCase()))];
  if (hs.length < 3) hs = hs.concat(["#6E4529", "#D9A441", "#F3EBDD"]);
  const rich = (h) => sat(h) * .7 + (1 - Math.abs(lum(h) - .18)) * .3;
  const c1 = [...hs].sort((a, b) => rich(b) - rich(a))[0];
  const rest = hs.filter((h) => h !== c1);
  const c2 = [...rest].sort((a, b) => contrast(b, c1) - contrast(a, c1))[0];
  const c3 = rest.filter((h) => h !== c2)[0] || c2;
  const tx = (h) => (contrast(h, "#FFFFFF") >= contrast(h, "#1E1A16") ? "#FFFFFF" : "#1E1A16");
  return { c1, c2, c3, tx: tx(c1), tx2: tx(c2), all: hs };
}
ALL.forEach((x, i) => { x.n = i + 1; x.pal = palette(x); });

// ---------- shelves ----------
document.querySelector(".chips").insertAdjacentHTML("afterend", '<p class="legend"><i></i>A gold bookmark means the book has an example output you can try.</p>');
let pick = "All";
$("chips").innerHTML = [["All", "All"]].concat(SHELVES).map(([k, label]) => {
  const n = k === "All" ? ALL.length : ALL.filter((x) => x.c === k).length;
  return `<button aria-pressed="${k === pick}" data-k="${esc(k)}">${esc(label)}<small>${n}</small></button>`;
}).join("");

function bookHTML(x) {
  const p = x.pal, i = ALL.indexOf(x), lv = LV.indexOf(x.l) + 1;
  return `<div class="slot">
    <button class="book" data-o="${i}" aria-label="Open ${esc(x.t)}" style="--c1:${p.c1};--c2:${p.c2};--c3:${p.c3};--tx:${p.tx};--tx2:${p.tx2}">
      <span class="b3d">
        <span class="face back"></span>
        <span class="face pages"></span>
        <span class="face topp"></span>
        <span class="face spine"><span>${esc(x.t)}</span></span>
        <span class="face cover">
          ${x.out ? '<span class="ribbon" title="Has an example output"></span>' : ""}<span class="orb"></span><span class="orb2"></span>
          <span class="no">Nº ${String(x.n).padStart(2, "0")}</span>
          <span class="band">${esc(x.c === "Pro briefs" ? "Pro brief" : x.c)}</span>
          <h3>${esc(x.t)}</h3>
          <span class="lvl">${[1, 2, 3].map((k) => `<i class="${k <= lv ? "on" : ""}"></i>`).join("")}&nbsp;${esc(x.l)}</span>
        </span>
      </span>
    </button>
    <button class="quick" data-c="${i}">Copy prompt</button>
  </div>`;
}
function render() {
  const q = $("q").value.trim().toLowerCase();
  const html = SHELVES.filter(([k]) => pick === "All" || pick === k).map(([k, label]) => {
    const books = ALL.filter((x) => x.c === k && (!q || (x.t + " " + x.goal + " " + x.c).toLowerCase().includes(q)));
    if (!books.length) return "";
    return `<section class="shelf"><h2>${esc(label)} <span>${books.length} ${books.length === 1 ? "book" : "books"}</span></h2><div class="rows">${books.map(bookHTML).join("")}</div></section>`;
  }).join("");
  $("library").innerHTML = html || '<p class="none">No book matches that. Try another word.</p>';
}
$("chips").addEventListener("click", (e) => {
  const b = e.target.closest("[data-k]"); if (!b) return;
  pick = b.dataset.k; $("chips").querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b)); render();
});
$("q").addEventListener("input", render);

// ---------- copying ----------
function copy(txt, btn, label) {
  const done = () => {
    if (!btn) return;
    const old = btn.innerHTML; btn.classList.add("ok"); btn.innerHTML = label || "Copied ✓";
    setTimeout(() => { btn.classList.remove("ok"); btn.innerHTML = old; }, 1600);
  };
  try { navigator.clipboard.writeText(txt).then(done, () => fallback(txt, done)); } catch (e) { fallback(txt, done); }
}
function fallback(txt, done) {
  const t = document.createElement("textarea"); t.value = txt; t.style.position = "fixed"; t.style.opacity = "0";
  document.body.appendChild(t); t.select();
  try { document.execCommand("copy"); done(); } catch (e) {}
  t.remove();
}

// ---------- open book ----------
let cur = null, lastFocus = null;
function openBook(i) {
  cur = ALL[i]; lastFocus = document.activeElement;
  const sp = document.querySelector(".spread");
  sp.style.setProperty("--c1", cur.pal.c1);
  $("ometa").textContent = `Nº ${String(cur.n).padStart(2, "0")} · ${cur.c === "Pro briefs" ? "Pro brief" : cur.c} · ${cur.l}`;
  $("otitle").textContent = cur.t;
  $("ogoal").textContent = fill(cur.goal);
  $("osw").innerHTML = cur.pal.all.slice(0, 6).map((h) => `<i style="background:${h}" title="${h}"></i>`).join("");
  if (cur.raw) {
    $("otext").innerHTML = `<div class="sec"><b>FULL BRIEF</b><div class="txt">${esc(cur.raw)}</div></div>`;
    $("oremix").innerHTML = "";
  } else {
    $("otext").innerHTML = fill(build(cur)).split("\n\n").map((blk) => {
      const n = blk.indexOf("\n");
      return `<div class="sec"><b>${esc(blk.slice(0, n))}</b><div class="txt">${esc(blk.slice(n + 1))}</div></div>`;
    }).join("");
    $("oremix").innerHTML = `<h4>Then remix it</h4>` + cur.r.map((r, j) => `<button data-r="${j}"><span>${esc(r)}</span><b>Copy</b></button>`).join("");
  }
  showPage("prompt");
  $("turn").hidden = !cur.out;
  $("open").classList.add("on"); $("open").setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden"; $("ocopy").focus();
}
function showPage(which, animate) {
  const out = which === "output";
  $("otext").hidden = out; $("outpage").hidden = !out;
  $("tabname").textContent = out ? "The output" : (cur.raw ? "The brief" : "The prompt");
  $("turn").textContent = out ? "← Back to the prompt" : "See the output →";
  $("turn").classList.toggle("isback", out);
  if (out && $("oframe").getAttribute("src") !== cur.out) $("oframe").setAttribute("src", cur.out);
  if (!out) $("oframe").setAttribute("src", "about:blank");
  const pg = out ? $("outpage") : $("otext");
  if (animate) { pg.classList.remove("turnin"); void pg.offsetWidth; pg.classList.add("turnin"); }
  $("right").scrollTop = 0;
}
$("turn").addEventListener("click", () => showPage($("outpage").hidden ? "output" : "prompt", true));
$("ofull").addEventListener("click", () => {
  $("fullframe").setAttribute("src", cur.out); $("fullname").textContent = cur.t;
  $("full").classList.add("on"); $("full").setAttribute("aria-hidden", "false"); $("fullclose").focus();
});
function closeFull() { $("full").classList.remove("on"); $("full").setAttribute("aria-hidden", "true"); $("fullframe").setAttribute("src", "about:blank"); $("ofull").focus(); }
$("fullclose").addEventListener("click", closeFull);
function closeBook() {
  $("oframe").setAttribute("src", "about:blank");
  $("open").classList.remove("on"); $("open").setAttribute("aria-hidden", "true");
  document.body.style.overflow = ""; if (lastFocus) lastFocus.focus();
}
$("library").addEventListener("click", (e) => {
  const o = e.target.closest("[data-o]"); if (o) return openBook(+o.dataset.o);
  const c = e.target.closest("[data-c]"); if (c) copy(textOf(ALL[+c.dataset.c]), c);
});
$("oclose").addEventListener("click", closeBook);
$("open").addEventListener("click", (e) => { if (e.target === $("open")) closeBook(); });
addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if ($("full").classList.contains("on")) closeFull();
  else if ($("open").classList.contains("on")) closeBook();
});
$("ocopy").addEventListener("click", () => copy(textOf(cur), $("ocopy")));
$("oremix").addEventListener("click", (e) => {
  const b = e.target.closest("[data-r]"); if (!b) return;
  copy(fill(cur.r[+b.dataset.r] + "." + TAIL), b.querySelector("b"), "Copied ✓");
});

addEventListener("claude:export", (e) => e.detail.setRows("#library", ALL.map((x) => ({ Shelf: x.c, Level: x.l, Title: x.t, Prompt: textOf(x) }))));
render();
}
