export type Lang = "both" | "en" | "zh";

export type BiText = {
  en: string;
  zh: string;
};

export function pickText(lang: Lang, text: BiText, sep = " · "): string {
  if (lang === "en") return text.en;
  if (lang === "zh") return text.zh;
  return `${text.en}${sep}${text.zh}`;
}

export function primaryText(lang: Lang, text: BiText): string {
  return lang === "zh" ? text.zh : text.en;
}

export function secondaryText(lang: Lang, text: BiText): string | null {
  return lang === "both" ? text.zh : null;
}

export function nextLang(lang: Lang): Lang {
  if (lang === "both") return "zh";
  if (lang === "zh") return "en";
  return "both";
}

export function langButtonLabel(lang: Lang): string {
  if (lang === "both") return "EN / 中文";
  if (lang === "zh") return "中文";
  return "EN";
}
