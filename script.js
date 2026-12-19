// Intro loader
window.addEventListener("load", () => {
  setTimeout(() => document.getElementById("loader")?.classList.add("done"), 650);
});

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
menuToggle?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle?.setAttribute("aria-expanded", "false");
}));

// Reveal sections as they enter the viewport
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

// Custom cursor with smooth trailing ring
const dot = document.querySelector(".cursor-dot");
const ring = document.querySelector(".cursor-ring");
let mouseX = innerWidth / 2, mouseY = innerHeight / 2;
let ringX = mouseX, ringY = mouseY;
window.addEventListener("mousemove", e => {
  mouseX = e.clientX; mouseY = e.clientY;
  if (dot) dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
});
function moveCursor() {
  ringX += (mouseX - ringX) * 0.16;
  ringY += (mouseY - ringY) * 0.16;
  if (ring) ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
  requestAnimationFrame(moveCursor);
}
if (matchMedia("(pointer:fine)").matches) moveCursor();

// Canvas particle field — lightweight and responsive
const canvas = document.getElementById("particles");
const ctx = canvas?.getContext("2d");
let particles = [];
let canvasW = 0, canvasH = 0;
function resizeCanvas() {
  if (!canvas || !ctx) return;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  canvasW = innerWidth; canvasH = innerHeight;
  canvas.width = canvasW * dpr; canvas.height = canvasH * dpr;
  canvas.style.width = `${canvasW}px`; canvas.style.height = `${canvasH}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const count = Math.min(85, Math.floor(canvasW / 15));
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * canvasW, y: Math.random() * canvasH,
    vx: (Math.random() - .5) * .22, vy: (Math.random() - .5) * .22,
    r: Math.random() * 1.5 + .35, alpha: Math.random() * .45 + .12
  }));
}
function drawParticles() {
  if (!ctx) return;
  ctx.clearRect(0, 0, canvasW, canvasH);
  particles.forEach((p, i) => {
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0 || p.x > canvasW) p.vx *= -1;
    if (p.y < 0 || p.y > canvasH) p.vy *= -1;
    ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(190,132,255,${p.alpha})`; ctx.fill();
    for (let j = i + 1; j < particles.length; j++) {
      const q = particles[j], dx = p.x - q.x, dy = p.y - q.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 105) {
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y);
        ctx.strokeStyle = `rgba(151,86,210,${(1 - dist / 105) * .11})`;
        ctx.lineWidth = .6; ctx.stroke();
      }
    }
  });
  requestAnimationFrame(drawParticles);
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas, { passive: true });
drawParticles();

// 3D orb reacts gently to pointer movement
const orb = document.getElementById("orb");
const orbStage = document.querySelector(".orb-stage");
orbStage?.addEventListener("mousemove", e => {
  if (!orb || !matchMedia("(pointer:fine)").matches) return;
  const rect = orbStage.getBoundingClientRect();
  const x = (e.clientX - rect.left) / rect.width - .5;
  const y = (e.clientY - rect.top) / rect.height - .5;
  orb.style.animationPlayState = "paused";
  orb.style.transform = `rotateX(${-y * 18}deg) rotateY(${x * 22}deg)`;
});
orbStage?.addEventListener("mouseleave", () => {
  if (orb) { orb.style.animationPlayState = "running"; orb.style.transform = ""; }
});

// Magnetic buttons
document.querySelectorAll(".magnetic").forEach(button => {
  button.addEventListener("mousemove", e => {
    if (!matchMedia("(pointer:fine)").matches) return;
    const r = button.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    button.style.transform = `translate(${dx * .12}px, ${dy * .18}px)`;
  });
  button.addEventListener("mouseleave", () => button.style.transform = "");
});

// Subtle project-card tilt
document.querySelectorAll(".project-card").forEach(card => {
  card.addEventListener("mousemove", e => {
    if (!matchMedia("(pointer:fine)").matches) return;
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5;
    const y = (e.clientY - r.top) / r.height - .5;
    card.style.transform = `perspective(900px) rotateY(${x * 3.5}deg) rotateX(${-y * 3.5}deg) translateY(-4px)`;
  });
  card.addEventListener("mouseleave", () => card.style.transform = "");
});
