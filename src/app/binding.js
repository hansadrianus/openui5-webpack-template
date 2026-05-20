import { getByPath } from "./path";

function toDisplayValue(value) {
  if (value == null) {
    return "";
  }

  if (typeof value === "object") {
    return JSON.stringify(value);
  }

  return String(value);
}

function parseAssignments(value) {
  return value
    .split(";")
    .map((entry) => entry.trim())
    .filter(Boolean)
    .map((entry) => {
      const separatorIndex = entry.indexOf(":");

      if (separatorIndex === -1) {
        return [undefined, entry];
      }

      return [
        entry.slice(0, separatorIndex).trim(),
        entry.slice(separatorIndex + 1).trim()
      ];
    });
}

function bindText(root, context) {
  root.querySelectorAll("[data-bind-text]").forEach((element) => {
    element.textContent = toDisplayValue(getByPath(context, element.dataset.bindText));
  });
}

function bindProperties(root, context) {
  root.querySelectorAll("[data-bind-prop]").forEach((element) => {
    parseAssignments(element.dataset.bindProp).forEach(([propertyName, path]) => {
      if (!propertyName) {
        return;
      }

      element[propertyName] = toDisplayValue(getByPath(context, path));
    });
  });
}

function bindI18n(root, translate) {
  root.querySelectorAll("[data-i18n-text]").forEach((element) => {
    element.textContent = translate(element.dataset.i18nText);
  });

  root.querySelectorAll("[data-i18n-prop]").forEach((element) => {
    parseAssignments(element.dataset.i18nProp).forEach(([propertyName, key]) => {
      if (!propertyName) {
        return;
      }

      element[propertyName] = translate(key);
    });
  });
}

function bindRepeats(root, context, translate) {
  root.querySelectorAll("[data-repeat]").forEach((host) => {
    const template = host.querySelector(":scope > template");
    const items = getByPath(context, host.dataset.repeat);

    if (!template || !Array.isArray(items)) {
      return;
    }

    host.querySelectorAll(":scope > [data-repeat-item]").forEach((element) => {
      element.remove();
    });

    items.forEach((item) => {
      const fragment = template.content.cloneNode(true);

      fragment.querySelectorAll("*").forEach((element) => {
        element.dataset.repeatItem = "";
      });

      bindI18n(fragment, translate);
      bindText(fragment, item);
      bindProperties(fragment, item);

      host.appendChild(fragment);
    });
  });
}

export function bindView(root, data, translate) {
  bindI18n(root, translate);
  bindRepeats(root, data, translate);
  bindText(root, data);
  bindProperties(root, data);
}
