const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

const STAR_COUNT = 120;
const stars = [];

function drawStar(cx, cy, spikes, outerRadius, innerRadius, alpha) {
  let rot = Math.PI / 2 * 3;
  let x = cx;
  let y = cy;
  const step = Math.PI / spikes;

  ctx.beginPath();
  ctx.moveTo(cx, cy - outerRadius);

  for (let i = 0; i < spikes; i++) {
    x = cx + Math.cos(rot) * outerRadius;
    y = cy + Math.sin(rot) * outerRadius;
    ctx.lineTo(x, y);
    rot += step;

    x = cx + Math.cos(rot) * innerRadius;
    y = cy + Math.sin(rot) * innerRadius;
    ctx.lineTo(x, y);
    rot += step;
  }

  ctx.lineTo(cx, cy - outerRadius);
  ctx.closePath();
  ctx.fillStyle = `rgba(255, 235, 150, ${alpha})`; // soft yellow
  ctx.fill();
}

for (let i = 0; i < STAR_COUNT; i++) {
  stars.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    size: Math.random() * 3 + 2,
    alpha: Math.random(),
    speed: Math.random() * 0.015 + 0.005,
  });
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  stars.forEach(star => {
    star.alpha += star.speed;
    if (star.alpha > 1 || star.alpha < 0.3) {
      star.speed *= -1;
    }

    drawStar(
      star.x,
      star.y,
      5,                // points
      star.size,        // outer radius
      star.size / 2,    // inner radius
      star.alpha
    );
  });

  requestAnimationFrame(animate);
}

animate();

const noButton = document.querySelector(".no");

noButton.addEventListener("mouseenter", () => {
  const x = Math.random() * 200 - 100; // move left/right
  const y = Math.random() * 200 - 100; // move up/down

  noButton.style.transform = `translate(${x}px, ${y}px)`;
});

const yesButton = document.querySelector(".yes");
const card = document.querySelector(".card");
const scene = document.querySelector(".scene");
const kiss = document.querySelector(".kiss");

const music = document.getElementById("bg-music");

yesButton.addEventListener("click", () => {
    // start music
  music.muted = false;
  music.volume = 0.6;
  music.play();

  // Fade out card
  card.style.transition = "opacity 0.6s ease";
  card.style.opacity = "0";

  setTimeout(() => {
    card.style.display = "none";

    // Show scene & move images together
    scene.classList.remove("hidden");
    scene.classList.add("active");

    // When they meet → show kiss & hide others
    setTimeout(() => {
      scene.classList.add("kiss-time"); // hides first two
      kiss.classList.remove("hidden");
      kiss.classList.add("show");
    }, 1300);

  }, 600);
});

document.addEventListener("click", (e) => {
  // optional: ignore clicks on buttons
  if (e.target.tagName === "BUTTON") return;

  for (let i = 0; i < 3; i++) {
    createHeart(e.clientX, e.clientY);
  }
});

function createHeart(x, y) {
  const heart = document.createElement("div");
  heart.className = "heart";

  const offsetX = Math.random() * 20 - 10;
  const offsetY = Math.random() * 20 - 10;

  heart.style.left = `${x + offsetX}px`;
  heart.style.top = `${y + offsetY}px`;

  heart.style.animationDuration = `${1 + Math.random()}s`;

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 1500);
}

document.addEventListener(
  "touchmove",
  (e) => {
    e.preventDefault();
  },
  { passive: false }
);

const maybeButton = document.querySelector(".maybe");

// Create full-screen overlay for Maybe
const maybeOverlay = document.createElement("div");
maybeOverlay.id = "maybeOverlay";
maybeOverlay.classList.add("hidden");
maybeOverlay.innerHTML = `<img src="maybe.jpg" />`;
document.body.appendChild(maybeOverlay);

// Style overlay
maybeOverlay.style.cssText = `
position: fixed;
inset: 0;
display: flex;
justify-content: center;
align-items: center;
opacity: 0;
pointer-events: none;
transition: opacity 1s ease;
z-index: 2000;
background: rgba(0,0,0,0.5);
`;

maybeOverlay.querySelector("img").style.maxWidth = "100%";
maybeOverlay.querySelector("img").style.maxHeight = "100%";

// Click Maybe → fade in overlay
maybeButton.addEventListener("click", () => {
  maybeOverlay.classList.add("show");
  maybeOverlay.style.opacity = "1";
  maybeOverlay.style.pointerEvents = "auto";
});

// Optional: click overlay → hide
maybeOverlay.addEventListener("click", () => {
  maybeOverlay.classList.remove("show");
  maybeOverlay.style.opacity = "0";
  maybeOverlay.style.pointerEvents = "none";
});
