import { getAppRating } from "./app-ratings.js";

export function setupAppDetails({
  dialog,
  image,
  category,
  title,
  description,
  tagsList,
  ratingBadge,
  openButton,
  closeButton,
  onOpenProject,
}) {
  let currentApp = null;

  closeButton.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });
  dialog.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      dialog.close();
    }
  });

  openButton.addEventListener("click", () => {
    if (!currentApp) {
      return;
    }
    const appToOpen = currentApp;
    dialog.close();
    onOpenProject?.(appToOpen);
  });

  return (app) => {
    currentApp = app;
    dialog.style.setProperty("--app-accent", app.accent);
    image.src = app.image;
    image.alt = `${app.title} screenshot`;
    category.textContent = app.category === "game" ? "Game" : "Tool";
    title.textContent = app.title;
    description.textContent = app.description;

    const tagItems = app.tags.map((tag) => {
      const item = document.createElement("li");
      item.className = "app-dialog__tag";
      item.textContent = tag;
      return item;
    });
    tagsList.replaceChildren(...tagItems);

    const rating = getAppRating(app.id);
    ratingBadge.textContent = `★ ${rating}/5`;
    ratingBadge.classList.toggle("is-rated", rating > 0);
    ratingBadge.setAttribute(
      "aria-label",
      rating > 0 ? `Your rating: ${rating} out of 5 stars` : "Not rated yet, 0 out of 5 stars",
    );

    openButton.setAttribute("aria-label", `Open ${app.title} rating and launch page`);
    dialog.showModal();
  };
}
