import { createIcon } from "./app-icons.js";
import { prepareWakePing } from "./wake-app.js";

export function renderApps(grid, apps, onAppSelect) {
  const fragment = document.createDocumentFragment();

  apps.forEach((app, index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "app-card";
    card.setAttribute("aria-label", `View details for ${app.title}`);
    card.style.setProperty("--app-accent", app.accent);
    card.style.setProperty("--stagger-index", String(index));
    card.addEventListener("click", () => onAppSelect(app));
    card.addEventListener("animationend", () => card.classList.add("is-entered"), { once: true });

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

    visual.append(image, category);

    const content = document.createElement("div");
    content.className = "app-card__content";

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

    content.append(title, footer);
    card.append(visual, content);
    prepareWakePing(app, card);
    fragment.append(card);
  });

  grid.replaceChildren(fragment);
}
