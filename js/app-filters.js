import { createIcon } from "./app-icons.js";
import { renderApps } from "./app-renderer.js";

function createEmptyState({ title, message, buttonLabel, onButtonClick, iconName = "layers" }) {
  const state = document.createElement("div");
  state.className = "empty-state";

  const icon = document.createElement("span");
  icon.className = "empty-state__icon";
  icon.append(createIcon(iconName));

  const heading = document.createElement("h2");
  heading.textContent = title;

  const description = document.createElement("p");
  description.textContent = message;

  state.append(icon, heading, description);
  if (buttonLabel && onButtonClick) {
    const button = document.createElement("button");
    button.className = "empty-state__reset";
    button.type = "button";
    button.textContent = buttonLabel;
    button.addEventListener("click", onButtonClick);
    state.append(button);
  }

  return state;
}

function setAppCount(element, count) {
  element.textContent = `${count} ${count === 1 ? "App" : "Apps"}`;
}

export function setupAppFilters({
  apps,
  grid,
  countElement,
  searchInput,
  clearButton,
  statusElement,
  filterButtons,
  onAppSelect,
}) {
  let activeCategory = "all";

  function resetFilters() {
    searchInput.value = "";
    activeCategory = "all";
    for (const button of filterButtons) {
      const isActive = button.dataset.category === activeCategory;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    }
    update();
    searchInput.focus();
  }

  function update() {
    const query = searchInput.value.trim().toLocaleLowerCase();
    const visibleApps = apps.filter((app) => {
      const matchesCategory = activeCategory === "all" || app.category === activeCategory;
      const searchableText = [app.title, app.tagline, app.description, ...app.tags].join(" ").toLocaleLowerCase();
      return matchesCategory && searchableText.includes(query);
    });

    setAppCount(countElement, apps.length);
    clearButton.hidden = searchInput.value.length === 0;

    if (apps.length === 0) {
      grid.replaceChildren(
        createEmptyState({
          title: "Your shelf is ready",
          message: "Your games and tools will appear here. Add your first project to apps.json when you’re ready.",
        }),
      );
      statusElement.textContent = "No projects have been added yet.";
      return;
    }

    if (visibleApps.length === 0) {
      grid.replaceChildren(
        createEmptyState({
          title: "No games or tools match your search",
          message: "Try a different search or reset your filters to see all projects.",
          buttonLabel: "Reset Filters",
          onButtonClick: resetFilters,
          iconName: "sparkles",
        }),
      );
      statusElement.textContent = "No matching projects.";
      return;
    }

    renderApps(grid, visibleApps, onAppSelect);
    statusElement.textContent = `Showing ${visibleApps.length} of ${apps.length} projects.`;
  }

  searchInput.addEventListener("input", update);
  clearButton.addEventListener("click", () => {
    searchInput.value = "";
    update();
    searchInput.focus();
  });

  for (const button of filterButtons) {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category;
      for (const filterButton of filterButtons) {
        const isActive = filterButton === button;
        filterButton.classList.toggle("is-active", isActive);
        filterButton.setAttribute("aria-pressed", String(isActive));
      }
      update();
    });
  }

  document.addEventListener("keydown", (event) => {
    const target = event.target;
    const isTyping =
      target instanceof HTMLElement &&
      (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));

    if (event.key === "/" && !isTyping && !event.altKey && !event.ctrlKey && !event.metaKey) {
      event.preventDefault();
      searchInput.focus();
    }
  });

  update();
}

export function showLoadError(grid, statusElement, error) {
  const state = createEmptyState({
    title: "We couldn’t load the shelf",
    message: error.message,
    buttonLabel: "Try again",
    onButtonClick: () => window.location.reload(),
    iconName: "globe",
  });
  state.classList.add("empty-state--error");
  grid.replaceChildren(state);
  statusElement.textContent = "There was a problem loading the projects.";
}
