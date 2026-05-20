import { bindView } from "./binding";
import { loadViewData } from "./api";
import { createTranslator, loadMessages } from "./i18n";

function showError(message) {
  const strip = document.querySelector("[data-app-error]");

  if (strip) {
    strip.hidden = false;
    strip.textContent = message;
  }
}

export async function startApp() {
  const root = document.querySelector("[data-app-root]") || document.body;
  const apiUrl = root.dataset.api || "./sample-response.json";
  const messages = await loadMessages();
  const translate = createTranslator(messages);

  try {
    const data = await loadViewData(apiUrl);
    bindView(root, data, translate);
  } catch (error) {
    bindView(root, {}, translate);
    showError(error.message);
  }
}
