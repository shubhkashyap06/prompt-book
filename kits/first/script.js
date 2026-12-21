// ✏️ STEP 1: Change the details below to your own. Then refresh the page.
/* ME-START */
const ME = {
  name: "Shubh",
  cls: "10",
  hobbies: ["Cricket", "Sketching", "Coding"],
  dream: "game designer",
  theme: "space"
};
/* ME-END */

const facts = [
  "I can name every planet in order in 5 seconds.",
  "My first website is this one!",
  "I learn best with music on.",
  "I want to visit every state in India."
];

// Fill the page with your details
document.getElementById("name").textContent = ME.name;
document.getElementById("logo").textContent = ME.name;
document.getElementById("footName").textContent = ME.name;
document.getElementById("dreamText").textContent = ME.dream;
document.getElementById("aboutText").textContent =
  `I'm ${ME.name}, a Class ${ME.cls} student. I love ${ME.hobbies.join(", ").toLowerCase()}, and I'm learning to build websites with AI.`;

// Hobby cards with simple icons
const icons = [
  '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="18" fill="#ff5a36"/><path d="M10 18 Q24 28 38 18 M10 30 Q24 20 38 30" stroke="#fff" stroke-width="3" fill="none"/></svg>',
  '<svg viewBox="0 0 48 48"><rect x="8" y="8" width="32" height="32" rx="8" fill="#3a6df0"/><path d="M16 32 L32 16" stroke="#fff" stroke-width="4" stroke-linecap="round"/></svg>',
  '<svg viewBox="0 0 48 48"><rect x="6" y="10" width="36" height="26" rx="4" fill="#20b37a"/><path d="M18 19 L13 23 L18 27 M30 19 L35 23 L30 27" stroke="#fff" stroke-width="3" fill="none"/></svg>'
];
document.getElementById("cards").innerHTML = ME.hobbies
  .map((h, i) => `<div class="card">${icons[i % icons.length]}${h}</div>`)
  .join("");

// Typing animation for the tagline
const tagline = `Future ${ME.dream} · Class ${ME.cls}`;
let i = 0;
(function type() {
  document.getElementById("typed").textContent = tagline.slice(0, i++);
  if (i <= tagline.length) setTimeout(type, 70);
})();

// Fun fact button
document.getElementById("factBtn").onclick = () => {
  document.getElementById("fact").textContent = facts[Math.floor(Math.random() * facts.length)];
};

// Dark mode button
document.getElementById("mode").onclick = (e) => {
  document.body.classList.toggle("dark");
  e.target.textContent = document.body.classList.contains("dark") ? "Light" : "Dark";
};
