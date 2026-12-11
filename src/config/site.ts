/** Общие настройки сайта. Меняются в одном месте и используются везде. */
export const siteConfig = {
  name: "NatureGuard",
  /** Язык по умолчанию. Позже добавятся "kk" и "en". */
  defaultLocale: "ru",
  locales: ["ru"],
} as const;

export type Locale = (typeof siteConfig.locales)[number];
