/**
 * 🎨 Дизайн-система NatureGuard — цвета, шрифты, отступы.
 *
 * Все значения взяты из макета в Figma. Хочешь поменять цвет —
 * меняешь одну строчку здесь, и он меняется во всём приложении.
 */
export const colors = {
  paper: "#F7F8F2", // фон экранов — тёплая «бумага»
  surface: "#FFFEFA", // фон карточек
  ink: "#192D25", // основной текст
  muted: "#4E6257", // второстепенный текст
  line: "#DCE4D8", // тонкие рамки
  soft: "#E8EFE2", // светло-зелёные плашки
  accent: "#32664B", // зелёные надписи и иконки
  action: "#24553D", // главные кнопки
  onAction: "#FFFFFF", // текст на главных кнопках
  forest: "#142C20", // тёмный фон камеры и большой карточки
  sage: "#E2ECD9", // карточка «Что здесь растёт?»
  sageLine: "#CDDDC4",
  cream: "#FFFEF7", // светлый текст на тёмном фоне
};

/**
 * Шрифты. Lora — с засечками, для заголовков.
 * Noto Sans — для обычного текста (в макете DM Sans, но в нём нет русских букв).
 */
export const fonts = {
  display: "Lora_500Medium",
  displayBold: "Lora_600SemiBold",
  displayItalic: "Lora_400Regular_Italic",
  body: "NotoSans_400Regular",
  bodyItalic: "NotoSans_400Regular_Italic",
  bodyMedium: "NotoSans_500Medium",
  bodyBold: "NotoSans_700Bold",
};

/** Отступы. Используем только эти числа, чтобы всё выглядело ровно. */
export const space = {
  xs: 4,
  s: 8,
  m: 16,
  l: 20,
  xl: 28,
};

/** Скругление углов. */
export const radius = {
  s: 12,
  m: 20,
  l: 24,
  pill: 999,
};
