const signals = [
  "LLM workflows connected booking, messaging, and product automation",
  "AWS ECS, SQS, and RDS powered scalable conversational services",
  "RAG evaluation improved answer relevance while reinforcing user trust",
  "Next.js and React surfaces reduced page load time by 30%",
  "OpenTelemetry and Grafana made AI quality, latency, and token use visible",
  "Reviews, mentoring, and test pipelines reduced production defects"
];

const dynamicSignal = document.querySelector("#dynamic-signal");
let signalIndex = 0;
let charIndex = 0;
let deleting = false;

function typeSignal() {
  if (!dynamicSignal) return;
  const phrase = signals[signalIndex];
  dynamicSignal.textContent = phrase.slice(0, charIndex) || "\u00a0";

  if (!deleting && charIndex < phrase.length) {
    charIndex += 1;
    setTimeout(typeSignal, 34);
    return;
  }

  if (!deleting && charIndex === phrase.length) {
    deleting = true;
    setTimeout(typeSignal, 1500);
    return;
  }

  if (deleting && charIndex > 0) {
    charIndex -= 1;
    setTimeout(typeSignal, 18);
    return;
  }

  deleting = false;
  signalIndex = (signalIndex + 1) % signals.length;
  setTimeout(typeSignal, 240);
}

typeSignal();

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const metricObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const target = entry.target;
    const finalValue = Number(target.dataset.count);
    const duration = 980;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      target.textContent = Math.round(finalValue * eased);
      if (progress < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
    metricObserver.unobserve(target);
  });
}, { threshold: 0.4 });

document.querySelectorAll("[data-count]").forEach((metric) => metricObserver.observe(metric));

const canvas = document.querySelector("#wellness-canvas");
const ctx = canvas.getContext("2d");
let width = 0;
let height = 0;
let deviceScale = Math.min(window.devicePixelRatio || 1, 2);
let particles = [];
let flows = [];

function resizeCanvas() {
  width = window.innerWidth;
  height = window.innerHeight;
  deviceScale = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(width * deviceScale);
  canvas.height = Math.floor(height * deviceScale);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  ctx.setTransform(deviceScale, 0, 0, deviceScale, 0, 0);

  const particleCount = width < 640 ? 42 : 84;
  const flowCount = width < 640 ? 9 : 20;
  particles = Array.from({ length: particleCount }, () => createParticle(true));
  flows = Array.from({ length: flowCount }, () => createFlow());
}

function createParticle(randomizeY = false) {
  return {
    x: Math.random() * width,
    y: randomizeY ? Math.random() * height : height + Math.random() * 120,
    vx: 0.12 + Math.random() * 0.52,
    vy: -0.08 - Math.random() * 0.25,
    size: 1 + Math.random() * 2.7,
    phase: Math.random() * Math.PI * 2,
    hue: Math.random() > 0.66 ? "255, 178, 74" : Math.random() > 0.42 ? "93, 242, 163" : "93, 220, 255"
  };
}

function createFlow() {
  return {
    x: -160 - Math.random() * width,
    y: height * (0.16 + Math.random() * 0.7),
    length: 120 + Math.random() * 300,
    speed: 0.7 + Math.random() * 1.45,
    arc: 16 + Math.random() * 48,
    alpha: 0.08 + Math.random() * 0.16,
    hue: Math.random() > 0.55 ? "93, 220, 255" : "93, 242, 163"
  };
}

function drawCanvas(time) {
  ctx.clearRect(0, 0, width, height);
  ctx.lineWidth = 1;

  flows.forEach((flow, index) => {
    flow.x += flow.speed;
    if (flow.x > width + 180) flows[index] = createFlow();

    ctx.beginPath();
    ctx.moveTo(flow.x, flow.y);
    ctx.quadraticCurveTo(flow.x + flow.length * 0.5, flow.y - flow.arc, flow.x + flow.length, flow.y + flow.arc * 0.22);
    ctx.strokeStyle = `rgba(${flow.hue}, ${flow.alpha})`;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(flow.x + flow.length, flow.y + flow.arc * 0.22, 2.2, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${flow.hue}, ${flow.alpha + 0.22})`;
    ctx.fill();
  });

  particles.forEach((node, index) => {
    const wave = Math.sin(time * 0.001 + node.phase) * 0.31;
    node.x += node.vx + wave;
    node.y += node.vy;

    if (node.x > width + 24 || node.y < -24) {
      particles[index] = createParticle(false);
      particles[index].x = -24;
      particles[index].y = height * (0.14 + Math.random() * 0.76);
      return;
    }

    ctx.beginPath();
    ctx.arc(node.x, node.y, node.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${node.hue}, 0.45)`;
    ctx.fill();

    const neighbor = particles[index + 1];
    if (neighbor) {
      const dx = node.x - neighbor.x;
      const dy = node.y - neighbor.y;
      const distance = Math.hypot(dx, dy);
      if (distance < 150) {
        ctx.beginPath();
        ctx.moveTo(node.x, node.y);
        ctx.lineTo(neighbor.x, neighbor.y);
        ctx.strokeStyle = `rgba(${node.hue}, ${0.13 * (1 - distance / 150)})`;
        ctx.stroke();
      }
    }
  });

  requestAnimationFrame(drawCanvas);
}

resizeCanvas();
requestAnimationFrame(drawCanvas);
window.addEventListener("resize", resizeCanvas, { passive: true });
