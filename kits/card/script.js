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

document.getElementById("name").textContent = ME.name;
document.getElementById("initial").textContent = ME.name[0] || "?";
document.getElementById("role").textContent = `Class ${ME.cls} · Future ${ME.dream}`;
document.getElementById("dream").textContent = ME.dream;
document.getElementById("hobbies").innerHTML = ME.hobbies.map(h => `<li>${h}</li>`).join("");

const card = document.getElementById("card");
const shine = document.getElementById("shine");

// Tilt the card in 3D as the pointer moves
document.addEventListener("pointermove", (e) => {
  const r = card.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width;   // 0 to 1
  const y = (e.clientY - r.top) / r.height;   // 0 to 1
  const tiltX = (0.5 - y) * 25;                // degrees
  const tiltY = (x - 0.5) * 25;
  card.style.transform = `rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
  shine.style.setProperty("--x", x * 100 + "%");
  shine.style.setProperty("--y", y * 100 + "%");
});
document.addEventListener("pointerleave", () => card.style.transform = "");

// Flip on click or Enter
card.onclick = () => card.classList.toggle("flip");
card.onkeydown = (e) => { if (e.key === "Enter") card.classList.toggle("flip"); };

// Floating background dots
const dots = document.getElementById("dots");
for (let i = 0; i < 25; i++) {
  const s = document.createElement("span");
  const size = 4 + Math.random() * 10;
  s.style.cssText = `left:${Math.random() * 100}%;width:${size}px;height:${size}px;animation-duration:${8 + Math.random() * 12}s;animation-delay:-${Math.random() * 20}s`;
  dots.appendChild(s);
}
