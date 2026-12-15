import { watch } from "vue";
import { loadTranslations } from "../utils/load";
import { locale, translations } from "../store";
import { LOCALES, LOCALE_DEFAULT } from "../constants";
import type { Locale } from "../types";

const localeKey = "portfolio-locale";

function readLocale(): Locale {
  try {
    const saved = window.localStorage.getItem(localeKey);
    if (saved === "zh" || saved === "en") return saved;
  } catch {
    // Storage may be blocked by the browser.
  }
  return LOCALE_DEFAULT;
}

export const useTranslations = () => {
  locale.value = readLocale();

  watch(
    locale,
    async (newLocale, previous) => {
      if (!newLocale) return;
      document.documentElement.lang = LOCALES[newLocale].iso;
      if (previous) {
        try {
          window.localStorage.setItem(localeKey, newLocale);
        } catch {
          // The current page can still switch languages.
        }
      }
      const messages = await loadTranslations("common", newLocale);
      if (newLocale !== locale.value || !messages) return;
      translations.value = messages;
      if (messages["site-title"]) document.title = messages["site-title"];
    },
    { immediate: true },
  );
};
