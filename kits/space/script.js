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

// Each planet is one section of the portfolio
const planets = [
  { title: "About me", text: `I'm ${ME.name}, a Class ${ME.cls} student who loves building things.`, color: 0xff7a45, size: 3, x: -6, z: -30 },
  { title: "My hobbies", text: ME.hobbies.join(" · "), color: 0x4fb3ff, size: 4, x: 7, z: -70 },
  { title: "Future goal", text: `One day I'll be a ${ME.dream}.`, color: 0xb76bff, size: 5, x: -5, z: -115 }
];

// --- Three.js setup ---
const canvas = document.getElementById("scene");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 1000);
scene.add(new THREE.AmbientLight(0xffffff, 0.35));
const sunLight = new THREE.PointLight(0xffffff, 1.4);
sunLight.position.set(20, 20, 20);
scene.add(sunLight);

// Stars: thousands of tiny points
const starGeo = new THREE.BufferGeometry();
const pos = [];
for (let i = 0; i < 4000; i++) pos.push((Math.random() - .5) * 300, (Math.random() - .5) * 300, -Math.random() * 300 + 50);
starGeo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
scene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.35 })));

// Planets
const meshes = planets.map(p => {
  const m = new THREE.Mesh(
    new THREE.SphereGeometry(p.size, 48, 48),
    new THREE.MeshStandardMaterial({ color: p.color, roughness: 0.6 })
  );
  m.position.set(p.x, 0, p.z);
  scene.add(m);
  return m;
});
// A ring around the last planet
const ring = new THREE.Mesh(new THREE.RingGeometry(7, 9, 64), new THREE.MeshBasicMaterial({ color: 0xe0c3ff, side: THREE.DoubleSide, transparent: true, opacity: .5 }));
ring.position.copy(meshes[2].position); ring.rotation.x = 1.2;
scene.add(ring);

// Resize the canvas to fit the screen
function resize() {
  renderer.setSize(innerWidth, innerHeight, false);
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
}
addEventListener("resize", resize);
resize();

// Scrolling moves the camera forward through space
const info = document.getElementById("info");
let current = -1;
function animate() {
  const max = document.body.scrollHeight - innerHeight;
  const t = max > 0 ? scrollY / max : 0;            // 0 at top, 1 at bottom
  camera.position.z = 15 - t * 125;
  camera.position.x = Math.sin(t * Math.PI * 2) * 3;
  meshes.forEach(m => m.rotation.y += 0.004);

  // Show the card for the nearest planet
  let near = -1;
  planets.forEach((p, i) => { if (Math.abs(camera.position.z - (p.z + 14)) < 12) near = i; });
  if (near !== current) {
    current = near;
    if (near >= 0) {
      document.getElementById("infoTitle").textContent = planets[near].title;
      document.getElementById("infoText").textContent = planets[near].text;
    }
    info.classList.toggle("show", near >= 0);
  }

  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}
animate();
