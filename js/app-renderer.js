import { createIcon } from "./app-icons.js";
import { getAppRating } from "./app-ratings.js";
import { prepareWakePing } from "./wake-app.js";

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const supportsFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

function attachCardTilt(card) {
  if (prefersReducedMotion.matches || !supportsFinePointer.matches) {
    return;
  }

  card.addEventListener("pointermove", (event) => {
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const tiltY = ((x / rect.width) - 0.5) * 8;
    const tiltX = (0.5 - (y / rect.height)) * 8;

    card.style.setProperty("--mouse-x", `${x.toFixed(1)}px`);
    card.style.setProperty("--mouse-y", `${y.toFixed(1)}px`);
    card.style.setProperty("--tilt-x", `${tiltX.toFixed(2)}deg`);
    card.style.setProperty("--tilt-y", `${tiltY.toFixed(2)}deg`);
  });

  card.addEventListener("pointerleave", () => {
    card.style.setProperty("--tilt-x", "0deg");
    card.style.setProperty("--tilt-y", "0deg");
  });
}

function formatCardRating(ratingElement, rating) {
  ratingElement.classList.toggle("is-rated", rating > 0);
  ratingElement.textContent = `★ ${rating}/5`;
  ratingElement.setAttribute("aria-label", rating > 0 ? `Rated ${rating} out of 5 stars` : "Not rated yet, 0 out of 5 stars");
}

export function syncCardRatings(grid) {
  const cards = grid.querySelectorAll(".app-card[data-app-id]");
  for (const card of cards) {
    const ratingElement = card.querySelector(".app-card__rating");
    if (!ratingElement) {
      continue;
    }
    const rating = getAppRating(card.dataset.appId);
    formatCardRating(ratingElement, rating);
  }
}

export function renderApps(grid, apps, onAppSelect) {
  const fragment = document.createDocumentFragment();

  apps.forEach((app, index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "app-card";
    card.dataset.appId = app.id;
    card.setAttribute("aria-label", `View details for ${app.title}`);
    card.style.setProperty("--app-accent", app.accent);
    card.style.setProperty("--stagger-index", String(index));
    card.addEventListener("click", () => onAppSelect(app));
    card.addEventListener("animationend", () => card.classList.add("is-entered"), { once: true });
    attachCardTilt(card);

    const visual = document.createElement("div");
    visual.className = "app-card__visual";

    const image = document.createElement("img");
    image.className = "app-card__image";
    image.src = app.image;
    image.alt = "";
    image.loading = "lazy";
    image.decoding = "async";
    image.addEventListener("error", () => {
      image.remove();
      const fallbackIcon = document.createElement("span");
      fallbackIcon.className = "app-card__icon";
      fallbackIcon.append(createIcon(app.icon));
      visual.append(fallbackIcon);
    }, { once: true });

    const category = document.createElement("span");
    category.className = "app-card__category";
    category.textContent = app.category === "game" ? "Game" : "Tool";

    const ratingBadge = document.createElement("span");
    ratingBadge.className = "app-card__rating";
    formatCardRating(ratingBadge, getAppRating(app.id));

    visual.append(image, category, ratingBadge);

    const content = document.createElement("div");
    content.className = "app-card__content";

    const head = document.createElement("div");
    head.className = "app-card__head";

    const title = document.createElement("h2");
    title.className = "app-card__title";
    title.textContent = app.title;

    const footer = document.createElement("div");
    footer.className = "app-card__footer";
    const launchText = document.createElement("span");
    launchText.textContent = "Details";
    const arrow = document.createElement("span");
    arrow.className = "app-card__arrow";
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "→";
    footer.append(launchText, arrow);

    head.append(title, footer);

    const tagline = document.createElement("p");
    tagline.className = "app-card__tagline";
    tagline.textContent = app.tagline;

    const tagsList = document.createElement("ul");
    tagsList.className = "app-card__tags";
    for (const tag of app.tags.slice(0, 3)) {
      const item = document.createElement("li");
      item.className = "app-card__tag";
      item.textContent = tag;
      tagsList.append(item);
    }

    content.append(head, tagline, tagsList);
    card.append(visual, content);
    prepareWakePing(app, card);
    fragment.append(card);
  });

  grid.replaceChildren(fragment);
}
