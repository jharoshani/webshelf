import { loadApps } from "./app-data.js";
import { setupAppDetails } from "./app-details.js";
import { setupAppFilters, showLoadError } from "./app-filters.js";
import { initCoderBackground } from "./bg-coder.js";

initCoderBackground(document.querySelector("#bg-coder"));

const grid = document.querySelector("#app-grid");
const countElement = document.querySelector("#app-count");
const searchInput = document.querySelector("#app-search");
const clearButton = document.querySelector("#clear-search");
const statusElement = document.querySelector("#results-status");
const filterButtons = [...document.querySelectorAll("[data-category]")];
const onAppSelect = setupAppDetails({
  dialog: document.querySelector("#app-dialog"),
  image: document.querySelector("#app-dialog-image"),
  category: document.querySelector("#app-dialog-category"),
  title: document.querySelector("#app-dialog-title"),
  description: document.querySelector("#app-dialog-description"),
  tagsList: document.querySelector("#app-dialog-tags"),
  openLink: document.querySelector("#app-dialog-open"),
  closeButton: document.querySelector("#app-dialog-close"),
});

try {
  const apps = await loadApps();
  setupAppFilters({
    apps,
    grid,
    countElement,
    searchInput,
    clearButton,
    statusElement,
    filterButtons,
    onAppSelect,
  });
} catch (error) {
  countElement.textContent = "Shelf unavailable";
  showLoadError(grid, statusElement, error);
  console.error("WebShelf could not initialize:", error);
}
