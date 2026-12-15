const ICON_PATHS = {
  grid: [
    "M4 4h6v6H4z",
    "M14 4h6v6h-6z",
    "M4 14h6v6H4z",
    "M14 14h6v6h-6z",
  ],
  gamepad: [
    "M6.5 9h11a4.5 4.5 0 0 1 4.3 5.8l-.8 2.7a2.1 2.1 0 0 1-3.5 1l-2.2-2H8.7l-2.2 2a2.1 2.1 0 0 1-3.5-1l-.8-2.7A4.5 4.5 0 0 1 6.5 9Z",
    "M8 11.5v4",
    "M6 13.5h4",
    "M16.5 12.5h.01",
    "M18.5 14.5h.01",
  ],
  calculator: [
    "M6 3.5h12a1.5 1.5 0 0 1 1.5 1.5v14a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 19V5A1.5 1.5 0 0 1 6 3.5Z",
    "M8 7.5h8",
    "M8 12h.01",
    "M12 12h.01",
    "M16 12h.01",
    "M8 16h.01",
    "M12 16h.01",
    "M16 16h.01",
  ],
  shirt: [
    "m8 5 4 2 4-2 5 3-2 4-2-1v9H7v-9l-2 1-2-4 5-3Z",
    "M9 5a3 3 0 0 0 6 0",
  ],
  sparkles: [
    "m12 3 1.4 5.6L19 10l-5.6 1.4L12 17l-1.4-5.6L5 10l5.6-1.4L12 3Z",
    "m19 14 .7 2.3L22 17l-2.3.7L19 20l-.7-2.3L16 17l2.3-.7L19 14Z",
    "m5 3 .6 1.9L7.5 5.5l-1.9.6L5 8l-.6-1.9-1.9-.6 1.9-.6L5 3Z",
  ],
  puzzle: [
    "M8 4h3a2 2 0 1 1 4 0h3a2 2 0 0 1 2 2v3a2 2 0 1 0 0 4v3a2 2 0 0 1-2 2h-3a2 2 0 1 0-4 0H8a2 2 0 0 1-2-2v-3a2 2 0 1 1 0-4V6a2 2 0 0 1 2-2Z",
  ],
  globe: [
    "M20.5 12a8.5 8.5 0 1 1-17 0 8.5 8.5 0 0 1 17 0Z",
    "M3.8 9h16.4",
    "M3.8 15h16.4",
    "M12 3.5a13.2 13.2 0 0 1 0 17",
    "M12 3.5a13.2 13.2 0 0 0 0 17",
  ],
  layers: [
    "m12 3 9 5-9 5-9-5 9-5Z",
    "m3 12 9 5 9-5",
    "m3 16 9 5 9-5",
  ],
};

export function isKnownIcon(name) {
  return Object.hasOwn(ICON_PATHS, name);
}

export function createIcon(name, className = "") {
  const paths = ICON_PATHS[name];
  if (!paths) {
    throw new Error(`Unknown icon "${name}" in apps.json.`);
  }

  const svgNamespace = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNamespace, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  if (className) {
    svg.setAttribute("class", className);
  }

  for (const pathData of paths) {
    const path = document.createElementNS(svgNamespace, "path");
    path.setAttribute("d", pathData);
    svg.append(path);
  }

  return svg;
}
