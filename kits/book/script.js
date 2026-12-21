// ✏️ STEP 1: Put your own details here, then refresh.
/* ME-START */
const ME = {
  name: "Shubh",
  cls: "10",
  hobbies: ["Cricket", "Sketching", "Coding"],
  dream: "game designer",
  theme: "space"
};
/* ME-END */

// Little doodles drawn with SVG
const doodle = {
  star: '<svg viewBox="0 0 200 120"><path d="M100 10 L118 50 L162 54 L128 82 L138 116 L100 96 L62 116 L72 82 L38 54 L82 50 Z" fill="#ffd23f" stroke="#2b2118" stroke-width="4"/></svg>',
  heart: '<svg viewBox="0 0 200 120"><path d="M100 110 C20 60 40 10 100 40 C160 10 180 60 100 110 Z" fill="#ff7b9c" stroke="#2b2118" stroke-width="4"/></svg>',
  rocket: '<svg viewBox="0 0 200 120"><path d="M100 8 C130 30 130 80 118 96 L82 96 C70 80 70 30 100 8 Z" fill="#7cc6fe" stroke="#2b2118" stroke-width="4"/><circle cx="100" cy="48" r="12" fill="#fff" stroke="#2b2118" stroke-width="4"/><path d="M88 98 L100 118 L112 98" fill="#ff9f1c" stroke="#2b2118" stroke-width="4"/></svg>'
};

// Each object is one page. Add more pages here!
const pages = [
  { cover: true, html: `<h1>The Story of ${ME.name}</h1><p>A book about me, written in code</p>` },
  { html: `<h2>Chapter 1: Hello!</h2>${doodle.star}<p>My name is ${ME.name}. I'm in Class ${ME.cls} and I love learning new things.</p>` },
  { html: `<h2>Chapter 2: What I love</h2>${doodle.heart}<p>My favourite things are ${ME.hobbies.join(", ").toLowerCase()}.</p>` },
  { html: `<h2>Chapter 3: Ten years later</h2>${doodle.rocket}<p>I'm working as a ${ME.dream}, and this website was where it all started.</p>` }
];

const book = document.getElementById("book");
book.innerHTML = pages.map((p, i) =>
  `<section class="page ${p.cover ? "cover" : ""}" style="z-index:${pages.length - i}">${p.html}<p class="num">${i + 1}</p></section>`
).join("");

const els = [...book.querySelectorAll(".page")];
let at = 0;

function update() {
  els.forEach((el, i) => el.classList.toggle("turned", i < at));
  document.getElementById("count").textContent = `${at + 1} / ${pages.length}`;
  document.getElementById("prev").disabled = at === 0;
  document.getElementById("next").disabled = at === pages.length - 1;
}
document.getElementById("next").onclick = () => { if (at < pages.length - 1) { at++; update(); } };
document.getElementById("prev").onclick = () => { if (at > 0) { at--; update(); } };
document.addEventListener("keydown", e => {
  if (e.key === "ArrowRight") document.getElementById("next").click();
  if (e.key === "ArrowLeft") document.getElementById("prev").click();
});
update();
