import { isKnownIcon } from "./app-icons.js";

const APP_ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const ACCENT_PATTERN = /^#[\da-f]{6}$/i;

function isHttpUrl(value, fieldName, appId, allowEmpty = false) {
  if (allowEmpty && value === "") {
    return true;
  }

  if (typeof value !== "string" || value.trim() === "") {
    throw new Error(`App "${appId}" must have a valid ${fieldName}.`);
  }

  let url;
  try {
    url = new URL(value);
  } catch {
    throw new Error(`App "${appId}" must have a valid ${fieldName}.`);
  }

  if (url.protocol !== "https:" && url.protocol !== "http:") {
    throw new Error(`App "${appId}" ${fieldName} must use HTTP or HTTPS.`);
  }

  return true;
}

function validateApp(app, index, seenIds) {
  const position = `apps.json entry ${index + 1}`;
  if (!app || typeof app !== "object" || Array.isArray(app)) {
    throw new Error(`${position} must be an object.`);
  }

  const { id, title, category, tagline, description, tags, url, image, accent, icon } = app;
  if (typeof id !== "string" || !APP_ID_PATTERN.test(id)) {
    throw new Error(`${position} needs a lowercase, hyphenated id.`);
  }
  if (seenIds.has(id)) {
    throw new Error(`Duplicate app id "${id}" in apps.json.`);
  }
  seenIds.add(id);

  if (typeof title !== "string" || !title.trim()) {
    throw new Error(`App "${id}" needs a title.`);
  }
  if (category !== "game" && category !== "tool") {
    throw new Error(`App "${id}" category must be "game" or "tool".`);
  }
  if (typeof tagline !== "string" || !tagline.trim()) {
    throw new Error(`App "${id}" needs a short tagline.`);
  }
  if (typeof description !== "string" || !description.trim()) {
    throw new Error(`App "${id}" needs a description.`);
  }
  if (typeof image !== "string" || !/^\.\/assets\/[\w.-]+\.(?:avif|gif|jpe?g|png|webp)$/i.test(image)) {
    throw new Error(`App "${id}" needs an image path inside assets/.`);
  }
  if (!Array.isArray(tags) || !tags.every((tag) => typeof tag === "string")) {
    throw new Error(`App "${id}" tags must be an array of strings.`);
  }
  if (typeof accent !== "string" || !ACCENT_PATTERN.test(accent)) {
    throw new Error(`App "${id}" accent must be a six-digit hex color.`);
  }
  if (typeof icon !== "string" || !isKnownIcon(icon)) {
    throw new Error(`App "${id}" needs a supported icon key.`);
  }

  isHttpUrl(url, "url", id);
  isHttpUrl(app.wakeUrl ?? "", "wakeUrl", id, true);

  return {
    id,
    title: title.trim(),
    category,
    tagline: tagline.trim(),
    description: description.trim(),
    tags: tags.map((tag) => tag.trim()).filter(Boolean),
    url,
    image,
    wakeUrl: app.wakeUrl ?? "",
    accent,
    icon,
  };
}

export async function loadApps() {
  const response = await fetch(new URL("../apps.json", import.meta.url));
  if (!response.ok) {
    throw new Error(`Could not load apps.json (HTTP ${response.status}).`);
  }

  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error("Could not read apps.json. Check that it contains valid JSON.");
  }

  if (!Array.isArray(data)) {
    throw new Error("apps.json must contain a JSON array.");
  }

  const seenIds = new Set();
  return data.map((app, index) => validateApp(app, index, seenIds));
}
