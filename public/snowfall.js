const control = document.querySelector('[data-snowfall-toggle]');
const canvas = document.createElement('canvas');
const context = canvas.getContext('2d');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const mobileWidth = window.matchMedia('(max-width: 600px)');

if (!control) {
  throw new Error('Snowfall control is missing.');
}
if (!context) {
  throw new Error('Canvas 2D context is unavailable for snowfall.');
}

canvas.className = 'snowfall-canvas';
canvas.setAttribute('aria-hidden', 'true');
canvas.setAttribute('role', 'presentation');
document.body.prepend(canvas);

const layers = [
  { radius: 0.5, speed: 11, opacity: 0.22, drift: 3 },
  { radius: 1.0, speed: 18, opacity: 0.32, drift: 5 },
  { radius: 1.5, speed: 25, opacity: 0.43, drift: 7 }
];
const particles = [];
let width = 0;
let height = 0;
let pixelRatio = 1;
let frame = null;
let lastFrameTime = 0;
let paused = false;

function randomX() {
  if (Math.random() < 0.2) {
    return Math.random() < 0.5
      ? Math.random() * width * 0.24
      : width * (0.76 + Math.random() * 0.24);
  }
  return Math.random() * width;
}

function particleCount() {
  const isMobile = mobileWidth.matches || width <= 600;
  const minimum = isMobile ? 35 : 120;
  const maximum = isMobile ? 45 : 150;
  const divisor = isMobile ? 8500 : 9600;
  return Math.min(maximum, Math.max(minimum, Math.round((width * height) / divisor)));
}

function makeParticle(index) {
  const layer = layers[index % layers.length];
  return {
    x: randomX(),
    y: Math.random() * height,
    radius: layer.radius + Math.random() * 0.5,
    speed: layer.speed + Math.random() * 5,
    opacity: layer.opacity + Math.random() * 0.06,
    drift: (Math.random() - 0.5) * layer.drift,
    phase: Math.random() * Math.PI * 2,
    soft: index % 12 === 2
  };
}

function draw() {
  context.clearRect(0, 0, width, height);
  context.fillStyle = '#f5ebd7';
  context.shadowColor = '#f5ebd7';
  const mobile = mobileWidth.matches || width <= 600;
  for (const particle of particles) {
    context.globalAlpha = particle.opacity + (mobile ? 0.08 : 0);
    context.shadowBlur = particle.soft ? 2 : 0;
    context.beginPath();
    context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
    context.fill();
  }
  context.shadowBlur = 0;
  context.globalAlpha = 1;
}

function resize() {
  width = window.innerWidth;
  height = window.innerHeight;
  pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(width * pixelRatio);
  canvas.height = Math.round(height * pixelRatio);
  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  const count = particleCount();
  if (particles.length > count) {
    particles.length = count;
  }
  while (particles.length < count) {
    particles.push(makeParticle(particles.length));
  }
  draw();
}

function stopAnimation() {
  if (frame !== null) {
    cancelAnimationFrame(frame);
    frame = null;
  }
  lastFrameTime = 0;
}

function animate(timestamp) {
  frame = null;
  if (paused || document.hidden || reducedMotion.matches) {
    return;
  }
  const elapsed = lastFrameTime ? Math.min((timestamp - lastFrameTime) / 1000, 0.08) : 0;
  lastFrameTime = timestamp;
  const wind = Math.sin(timestamp / 5000) * 2;
  for (const particle of particles) {
    particle.x +=
      (wind + particle.drift + Math.sin(timestamp / 1800 + particle.phase) * 0.45) * elapsed;
    particle.y += particle.speed * elapsed;
    if (particle.y > height + particle.radius) {
      particle.y = -particle.radius;
      particle.x = randomX();
    }
    if (particle.x < -particle.radius) {
      particle.x = width + particle.radius;
    } else if (particle.x > width + particle.radius) {
      particle.x = -particle.radius;
    }
  }
  draw();
  frame = requestAnimationFrame(animate);
}

function start() {
  if (frame !== null || paused || document.hidden || reducedMotion.matches) {
    return;
  }
  frame = requestAnimationFrame(animate);
}

function setControlLabel() {
  const action = paused ? 'Resume' : 'Pause';
  control.textContent = `${action} snow`;
  control.setAttribute('aria-label', `${action} snowfall`);
}

function updateMotionPreference() {
  if (reducedMotion.matches) {
    stopAnimation();
    canvas.hidden = true;
    control.hidden = true;
    context.clearRect(0, 0, width, height);
    return;
  }
  canvas.hidden = false;
  control.hidden = false;
  setControlLabel();
  start();
}

control.addEventListener('click', () => {
  paused = !paused;
  setControlLabel();
  if (paused) {
    stopAnimation();
  } else {
    start();
  }
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    stopAnimation();
  } else {
    start();
  }
});

window.addEventListener('resize', () => {
  resize();
  start();
});

reducedMotion.addEventListener('change', updateMotionPreference);
resize();
updateMotionPreference();
