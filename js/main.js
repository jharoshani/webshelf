import { loadApps } from "./app-data.js";
import { setupAppFilters, showLoadError } from "./app-filters.js";

const grid = document.querySelector("#app-grid");
const countElement = document.querySelector("#app-count");
const searchInput = document.querySelector("#app-search");
const clearButton = document.querySelector("#clear-search");
const statusElement = document.querySelector("#results-status");
const filterButtons = [...document.querySelectorAll("[data-category]")];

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
  });
} catch (error) {
  countElement.textContent = "Shelf unavailable";
  showLoadError(grid, statusElement, error);
  console.error("WebShelf could not initialize:", error);
}
