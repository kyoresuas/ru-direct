/**
 * Заполнить первый экран при перезагрузке до подключения React
 */
export const INITIAL_VIEW = `
(() => {
  const root = document.documentElement;
  const custom = root.dataset.initial === "services";
  const panel = document.getElementById(custom ? "services" : "preset-panel");
  if (!panel || !root.dataset.initial) return;

  try {
    const read = key => JSON.parse(sessionStorage.getItem("ru-direct:" + key))?.data;
    const stars = read("stars");
    if (Number.isInteger(stars)) {
      document.querySelector('[data-preview="stars"]').dataset.value = stars.toLocaleString("ru-RU");
    }

    if (performance.getEntriesByType("navigation")[0]?.type !== "reload") return;
    const view = read(custom ? "custom-view" : "preset-view");
    if (!view || view.url !== (custom ? location.hash : location.search)) return;

    for (const field of panel.querySelectorAll("[data-preview]")) {
      const value = view.text[field.dataset.preview];
      if (typeof value === "string") field.dataset.value = value;
    }

    const inputs = new Map();
    for (const input of panel.querySelectorAll("input[type=radio], input[type=checkbox]")) {
      const name = input.getAttribute("aria-label");
      input.checked = custom ? view.names.includes(name) : view[input.name] === input.value;
      if (custom && input.checked) inputs.set(name, input);
    }

    if (custom) {
      document.getElementById("custom-format").value = view.format;
      const chosen = panel.querySelectorAll("[data-chosen]");
      for (const [index, row] of chosen.entries()) {
        const name = view.names[index];
        const input = inputs.get(name);
        if (!input) continue;
        row.querySelector("[data-preview]").dataset.value = name;
        const icon = input.parentElement.querySelector(".app-icon");
        row.querySelector(".app-icon").style.backgroundImage = icon.style.backgroundImage;
        row.hidden = false;
      }
    }

    if (view.client === "amnezia" && view.tier === "ru-full") root.dataset.full = "";
    if (/^[a-z0-9-]+$/.test(view.icon)) {
      root.style.setProperty("--initial-icon", "var(--clients-" + view.icon + ")");
    }
    root.dataset.restoring = custom ? (view.names.length ? "selected" : "empty") : (view.extra ? "extra" : "single");
  } catch {
    return;
  }
})();
`;
