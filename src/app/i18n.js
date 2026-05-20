import defaultBundle from "../i18n/i18n.properties";

function parseProperties(content) {
  return content
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith("#") && line.includes("="))
    .reduce((messages, line) => {
      const separatorIndex = line.indexOf("=");
      const key = line.slice(0, separatorIndex).trim();
      const value = line.slice(separatorIndex + 1).trim();

      messages[key] = value;
      return messages;
    }, {});
}

function formatMessage(message, values = []) {
  return values.reduce((text, value, index) => {
    return text.replaceAll(`{${index}}`, value ?? "");
  }, message);
}

export async function loadMessages(locale = navigator.language) {
  const baseMessages = parseProperties(defaultBundle);
  const language = locale.toLowerCase().split("-")[0];

  if (!language || language === "en") {
    return baseMessages;
  }

  try {
    const response = await fetch(`./i18n/i18n_${language}.properties`);

    if (!response.ok) {
      return baseMessages;
    }

    return {
      ...baseMessages,
      ...parseProperties(await response.text())
    };
  } catch {
    return baseMessages;
  }
}

export function createTranslator(messages) {
  return function translate(key, values = []) {
    return formatMessage(messages[key] ?? key, values);
  };
}
