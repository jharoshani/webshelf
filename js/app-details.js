export function setupAppDetails({ dialog, image, category, title, description, tagsList, openLink, closeButton }) {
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

  return (app) => {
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

    openLink.href = app.url;
    openLink.setAttribute("aria-label", `Open ${app.title} in a new tab`);
    dialog.showModal();
  };
}
