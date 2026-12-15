export function setupAppDetails({ dialog, image, category, title, description, openLink, closeButton }) {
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
    image.src = app.image;
    image.alt = `${app.title} screenshot`;
    category.textContent = app.category === "game" ? "Game" : "Tool";
    title.textContent = app.title;
    description.textContent = app.description;
    openLink.href = app.url;
    openLink.setAttribute("aria-label", `Open ${app.title} in a new tab`);
    dialog.showModal();
  };
}
