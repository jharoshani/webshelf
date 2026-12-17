import { getAppRating, setAppRating } from "./app-ratings.js";

const REACTIONS = {
  0: "No rating yet — optional!",
  1: "😅 Tough crowd! Thanks for the honesty.",
  2: "🤔 Room to level up!",
  3: "🙂 Solid pick — gets the job done!",
  4: "🔥 Awesome! Almost perfection!",
  5: "🤩 Legendary! 5-star masterpiece!",
};

const CONFETTI_COLORS = ["#fde68a", "#f472b6", "#c084fc", "#fda4af", "#38bdf8", "#34d399"];
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function spawnConfettiBurst(container, originStar, starCount) {
  if (prefersReducedMotion.matches || !container || !originStar) {
    return;
  }

  const containerRect = container.getBoundingClientRect();
  const starRect = originStar.getBoundingClientRect();
  const originX = starRect.left - containerRect.left + starRect.width / 2;
  const originY = starRect.top - containerRect.top + starRect.height / 2;
  const particleCount = 10 + starCount * 4;

  const fragment = document.createDocumentFragment();
  for (let i = 0; i < particleCount; i += 1) {
    const particle = document.createElement("span");
    particle.className = "rating-confetti__piece";
    const angle = (Math.PI * 2 * i) / particleCount + (Math.random() - 0.5) * 0.4;
    const distance = 36 + Math.random() * (44 + starCount * 10);
    const dx = Math.cos(angle) * distance;
    const dy = Math.sin(angle) * distance - 12;
    const rotation = Math.round((Math.random() - 0.5) * 320);
    const size = 5 + Math.round(Math.random() * 5);
    const color = CONFETTI_COLORS[i % CONFETTI_COLORS.length];

    particle.style.left = `${originX}px`;
    particle.style.top = `${originY}px`;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.background = color;
    particle.style.setProperty("--dx", `${dx.toFixed(1)}px`);
    particle.style.setProperty("--dy", `${dy.toFixed(1)}px`);
    particle.style.setProperty("--rot", `${rotation}deg`);
    particle.addEventListener("animationend", () => particle.remove(), { once: true });
    fragment.append(particle);
  }

  container.append(fragment);
}

export function setupRatingOverlay({
  overlay,
  closeButton,
  category,
  thumb,
  title,
  starsContainer,
  confettiContainer,
  scoreElement,
  reactionElement,
  openProjectLink,
  onRatingChange,
}) {
  const starButtons = [...starsContainer.querySelectorAll(".rating-star")];
  let currentApp = null;

  function renderStars(rating, { animate = false } = {}) {
    starButtons.forEach((button) => {
      const value = Number(button.dataset.value);
      const isActive = value <= rating;
      button.classList.toggle("is-active", isActive);
      button.classList.remove("is-preview");
      button.setAttribute("aria-checked", String(value === rating));

      if (animate && isActive) {
        button.classList.remove("is-popping");
        // Force reflow so re-clicking a star replays the spring pop
        void button.offsetWidth;
        button.classList.add("is-popping");
      } else if (!isActive) {
        button.classList.remove("is-popping");
      }
    });

    scoreElement.textContent = `${rating} / 5`;
    scoreElement.classList.toggle("is-rated", rating > 0);
    reactionElement.textContent = REACTIONS[rating] ?? REACTIONS[0];
    reactionElement.classList.toggle("is-rated", rating > 0);

    if (animate && rating > 0) {
      reactionElement.classList.remove("is-bouncing");
      void reactionElement.offsetWidth;
      reactionElement.classList.add("is-bouncing");
    }
  }

  function previewStars(hoverValue) {
    starButtons.forEach((button) => {
      const value = Number(button.dataset.value);
      button.classList.toggle("is-preview", hoverValue > 0 && value <= hoverValue);
    });
  }

  function selectRating(value, originButton) {
    if (!currentApp) {
      return;
    }
    const saved = setAppRating(currentApp.id, value);
    renderStars(saved, { animate: true });
    spawnConfettiBurst(confettiContainer, originButton, saved);
    onRatingChange?.(currentApp, saved);
  }

  starButtons.forEach((button) => {
    const value = Number(button.dataset.value);

    button.addEventListener("pointerenter", () => previewStars(value));
    button.addEventListener("focus", () => previewStars(value));
    button.addEventListener("click", () => selectRating(value, button));
  });

  starsContainer.addEventListener("pointerleave", () => previewStars(0));
  starsContainer.addEventListener("focusout", (event) => {
    if (!starsContainer.contains(event.relatedTarget)) {
      previewStars(0);
    }
  });

  starsContainer.addEventListener("keydown", (event) => {
    if (!currentApp) {
      return;
    }
    const current = getAppRating(currentApp.id);
    let next = null;
    if (event.key === "ArrowRight" || event.key === "ArrowUp") {
      next = Math.min(5, current + 1);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
      next = Math.max(1, current - 1);
    }
    if (next !== null) {
      event.preventDefault();
      const targetButton = starButtons[next - 1];
      targetButton?.focus();
      selectRating(next, targetButton);
    }
  });

  function closeOverlay() {
    confettiContainer.replaceChildren();
    if (overlay.open) {
      overlay.close();
    }
  }

  closeButton.addEventListener("click", closeOverlay);
  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) {
      closeOverlay();
    }
  });
  overlay.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      closeOverlay();
    }
  });

  openProjectLink.addEventListener("click", () => {
    // Allow the native target="_blank" navigation to trigger, then return WebShelf to the main page
    window.setTimeout(closeOverlay, 0);
  });

  return (app) => {
    currentApp = app;
    overlay.style.setProperty("--app-accent", app.accent);
    category.textContent = app.category === "game" ? "Game" : "Tool";
    thumb.src = app.image;
    thumb.alt = `${app.title} preview`;
    title.textContent = `Rate ${app.title}`;
    openProjectLink.href = app.url;
    openProjectLink.setAttribute("aria-label", `Open ${app.title} in a new tab`);
    confettiContainer.replaceChildren();

    renderStars(getAppRating(app.id), { animate: false });
    overlay.showModal();
  };
}
