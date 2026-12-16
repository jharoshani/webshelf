const CODE_TOKENS = [
  "{ }",
  "</>",
  "=>",
  "async",
  "const",
  "0xFF",
  "() =>",
  "true",
  "&&",
  "git",
  "npm",
  "fn()",
  "[ ]",
  "200 OK",
  "::",
  "/* */",
  "return",
  "await",
  "✦",
  "✧",
  "⋆",
  "♡",
];

const SYNTAX_COLORS = [
  [244, 114, 182], // blossom pink
  [192, 132, 252], // orchid lavender
  [253, 164, 175], // rose gold
  [253, 230, 138], // champagne gold
  [103, 232, 249], // soft aqua
];

function randomBetween(min, max) {
  return min + Math.random() * (max - min);
}

/**
 * Initializes an interactive floating code-token constellation on a background canvas.
 * @param {HTMLCanvasElement | null} canvas
 */
export function initCoderBackground(canvas) {
  if (!canvas) {
    return;
  }

  const context = canvas.getContext("2d");
  if (!context) {
    return;
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const pointer = { x: -9999, y: -9999, active: false };
  let width = 0;
  let height = 0;
  let dpr = 1;
  let particles = [];
  let frameId = 0;

  function createParticles() {
    const count = Math.min(54, Math.max(24, Math.floor((width * height) / 26000)));
    particles = Array.from({ length: count }, () => {
      const color = SYNTAX_COLORS[Math.floor(Math.random() * SYNTAX_COLORS.length)];
      return {
        text: CODE_TOKENS[Math.floor(Math.random() * CODE_TOKENS.length)],
        color,
        x: randomBetween(0, width),
        y: randomBetween(0, height),
        vx: randomBetween(-0.18, 0.18),
        vy: randomBetween(-0.32, -0.1),
        size: randomBetween(11, 15),
        baseAlpha: randomBetween(0.1, 0.24),
        phase: randomBetween(0, Math.PI * 2),
      };
    });
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    createParticles();
  }

  function drawFrame(now = 0) {
    context.clearRect(0, 0, width, height);
    context.textAlign = "center";
    context.textBaseline = "middle";

    const connectRadius = 155;

    for (let i = 0; i < particles.length; i += 1) {
      const item = particles[i];

      if (!reducedMotion.matches) {
        item.x += item.vx;
        item.y += item.vy;

        if (item.y < -30) {
          item.y = height + 30;
          item.x = randomBetween(0, width);
        }
        if (item.x < -40) {
          item.x = width + 40;
        } else if (item.x > width + 40) {
          item.x = -40;
        }
      }

      const twinkle = 0.04 * Math.sin(now * 0.0015 + item.phase);
      let alpha = item.baseAlpha + twinkle;

      if (pointer.active) {
        const dx = pointer.x - item.x;
        const dy = pointer.y - item.y;
        const dist = Math.hypot(dx, dy);

        if (dist < connectRadius) {
          const proximity = 1 - dist / connectRadius;
          alpha += proximity * 0.48;

          const [r, g, b] = item.color;
          context.strokeStyle = `rgba(${r}, ${g}, ${b}, ${(proximity * 0.26).toFixed(3)})`;
          context.lineWidth = 1;
          context.beginPath();
          context.moveTo(item.x, item.y);
          context.lineTo(pointer.x, pointer.y);
          context.stroke();
        }
      }

      const [r, g, b] = item.color;
      context.font = `600 ${item.size}px "JetBrains Mono", ui-monospace, monospace`;
      context.fillStyle = `rgba(${r}, ${g}, ${b}, ${Math.min(0.85, Math.max(0.05, alpha)).toFixed(3)})`;
      context.fillText(item.text, item.x, item.y);
    }
  }

  function loop(now) {
    drawFrame(now);
    frameId = window.requestAnimationFrame(loop);
  }

  function start() {
    if (reducedMotion.matches) {
      drawFrame(0);
      return;
    }
    if (!frameId) {
      frameId = window.requestAnimationFrame(loop);
    }
  }

  function stop() {
    if (frameId) {
      window.cancelAnimationFrame(frameId);
      frameId = 0;
    }
  }

  window.addEventListener("resize", () => {
    resize();
    if (reducedMotion.matches) {
      drawFrame(0);
    }
  });

  window.addEventListener("pointermove", (event) => {
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    pointer.active = true;
  }, { passive: true });

  window.addEventListener("pointerleave", () => {
    pointer.active = false;
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stop();
    } else {
      start();
    }
  });

  reducedMotion.addEventListener("change", () => {
    stop();
    start();
  });

  resize();
  start();
}
