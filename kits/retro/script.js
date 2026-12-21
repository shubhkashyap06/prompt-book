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

document.getElementById("title").textContent = ME.name.toUpperCase();

const screens = {
  about: { t: "PLAYER INFO", b: `NAME: ${ME.name}<br>CLASS: ${ME.cls}<br>SPECIAL MOVE: learning fast<br>LIVES: ♥ ♥ ♥` },
  levels: { t: "LEVELS UNLOCKED", b: ME.hobbies.map((h, i) => `LVL ${i + 1}: ${h}<div class="bar"><i style="width:${90 - i * 15}%"></i></div>`).join("") },
  boss: { t: "FINAL BOSS", b: `Become a <span style="color:#ffe14d">${ME.dream}</span>.<br>Boss health: 100%<br>Status: training every day...` }
};

const items = [...document.querySelectorAll(".menu li")];
let pick = 0;

// 8-bit beep using the Web Audio API
let audio;
function beep(freq = 520) {
  try {
    audio = audio || new AudioContext();
    const o = audio.createOscillator(), g = audio.createGain();
    o.type = "square"; o.frequency.value = freq;
    g.gain.value = 0.08;
    o.connect(g).connect(audio.destination);
    o.start(); o.stop(audio.currentTime + 0.08);
  } catch (e) {}
}

function draw() { items.forEach((li, i) => li.classList.toggle("on", i === pick)); }

function open(k) {
  beep(780);
  document.getElementById("pTitle").textContent = screens[k].t;
  document.getElementById("pBody").innerHTML = screens[k].b;
  document.getElementById("panel").hidden = false;
}

document.addEventListener("keydown", (e) => {
  if (!document.getElementById("panel").hidden) { if (e.key === "Escape" || e.key === "Enter") close(); return; }
  if (e.key === "ArrowDown") { pick = (pick + 1) % items.length; beep(); draw(); }
  if (e.key === "ArrowUp") { pick = (pick + items.length - 1) % items.length; beep(); draw(); }
  if (e.key === "Enter") open(items[pick].dataset.k);
});
items.forEach((li, i) => li.onclick = () => { pick = i; draw(); open(li.dataset.k); });

function close() { beep(300); document.getElementById("panel").hidden = true; }
document.getElementById("back").onclick = close;

draw();
