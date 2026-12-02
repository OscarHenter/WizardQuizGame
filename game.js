

const hero = document.getElementById("hero");
const dragon = document.getElementById("dragon");
const dragonHpBar = document.getElementById("dragon-hp");

const brandon = document.getElementById("brandon");
const brandonHpBar = document.getElementById("brandon-hp");
const brandonFighter = document.getElementById("brandon-fighter");

// Dragon HP
let dragonHp = 5;
let maxDragonHp = 5;

// Brandon HP
let brandonHp = 5;
let maxBrandonHp = 5;

// Boss status
let dragonDefeated = false;
let brandonReady = false;
let brandonDefeated = false;

// Projectiles
let projectiles = [];
let lastTime = performance.now();

function launchProjectile(fromEl, toEl, emoji, onImpact) {
  if (!fromEl || !toEl) return;

  const start = fromEl.getBoundingClientRect();
  const end = toEl.getBoundingClientRect();

  const el = document.createElement("div");
  el.textContent = emoji;
  el.style.position = "fixed";
  el.style.fontSize = "2.2rem";
  el.style.pointerEvents = "none";
  el.style.zIndex = "55";

  document.body.appendChild(el);

  projectiles.push({
    el: el,
    x0: start.left + start.width * 0.7,
    y0: start.top + start.height * 0.45,
    x1: end.left + end.width * 0.3,
    y1: end.top + end.height * 0.45,
    t: 0,
    duration: 0.32,
    onImpact: onImpact
  });
}

// Update dragon HP bar
function updateDragonHp() {
  dragonHpBar.style.width =
    (dragonHp / maxDragonHp) * 100 + "%";
}

// Update Brandon HP bar
function updateBrandonHp() {
  brandonHpBar.style.width =
    (brandonHp / maxBrandonHp) * 100 + "%";
}

// Only projectiles move in this game loop
function gameLoop(now) {
  const dt = (now - lastTime) / 1000;
  lastTime = now;

  for (let i = projectiles.length - 1; i >= 0; i--) {
    const p = projectiles[i];

    p.t += dt / p.duration;

    let progress = Math.min(1, p.t);

    const x = p.x0 + (p.x1 - p.x0) * progress;
    const y = p.y0 + (p.y1 - p.y0) * progress;

    p.el.style.left = x + "px";
    p.el.style.top = y + "px";
    p.el.style.transform = "translate(-50%, -50%)";

    if (progress >= 1) {
      p.el.remove();
      projectiles.splice(i, 1);

      if (p.onImpact) {
        p.onImpact();
      }
    }
  }

  requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);

// Correct answer = attack the current boss
export function onCorrectAnswer() {

  // Attack the dragon first
  if (!dragonDefeated) {

    dragonHp = Math.max(0, dragonHp - 1);

    launchProjectile(hero, dragon, "⚡", () => {
      updateDragonHp();

      if (dragonHp <= 0) {
        dragonDefeated = true;

        dragon.textContent = "💥";

        setTimeout(() => {
          dragon.style.display = "none";

          brandonFighter.style.display = "block";
          brandon.style.display = "block";
          brandon.style.opacity = "1";

          brandonReady = true;
        }, 1200);
      }
    });

  }

  // Attack Brandon after the dragon is defeated
  else if (brandonReady && !brandonDefeated) {

    brandonHp = Math.max(0, brandonHp - 1);

    launchProjectile(hero, brandon, "🔥", () => {
      updateBrandonHp();

      if (brandonHp <= 0) {
        brandonDefeated = true;
        brandon.textContent = "💥";
      }
    });

  }
}

// Wrong answer = current boss attacks you
export function onWrongAnswer() {

  if (!dragonDefeated) {

    launchProjectile(dragon, hero, "🔥", () => {
      hero.style.filter = "brightness(0.6)";
      setTimeout(() => {
        hero.style.filter = "";
      }, 200);
    });

  }

  else if (brandonReady && !brandonDefeated) {

    launchProjectile(brandon, hero, "💥", () => {
      hero.style.filter = "brightness(0.6)";
      setTimeout(() => {
        hero.style.filter = "";
      }, 200);
    });

  }
}
// =================================
// THREE.JS SETUP
// =================================

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);

camera.position.z = 5;

const renderer = new THREE.WebGLRenderer({
  alpha: true,
  antialias: true
});

renderer.setSize(window.innerWidth, window.innerHeight);

renderer.domElement.style.position = "fixed";
renderer.domElement.style.top = "0";
renderer.domElement.style.left = "0";
renderer.domElement.style.zIndex = "-1";
renderer.domElement.style.pointerEvents = "none";

document.body.appendChild(renderer.domElement);

// Lighting
const light = new THREE.AmbientLight(0xffffff, 2);
scene.add(light);

// Test 3D object
const geometry = new THREE.IcosahedronGeometry(1, 1);

const material = new THREE.MeshStandardMaterial({
  color: 0x9933ff,
  wireframe: true
});

const crystal = new THREE.Mesh(geometry, material);

scene.add(crystal);

// Three.js animation
function animateThree() {
  requestAnimationFrame(animateThree);

  crystal.rotation.x += 0.005;
  crystal.rotation.y += 0.01;

  renderer.render(scene, camera);
}

animateThree();

// Resize
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();

  renderer.setSize(
    window.innerWidth,
    window.innerHeight
  );
});
