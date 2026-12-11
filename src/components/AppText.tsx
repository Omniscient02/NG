import { StyleSheet, Text, type TextProps } from "react-native";
import { colors, fonts } from "@/constants/theme";

/**
 * ✏️ Текст в стиле макета. Вместо обычного <Text> пишем <AppText kind="...">.
 *
 * - hero — самый большой заголовок на главной
 * - title — заголовок экрана
 * - section — заголовок раздела
 * - card — название в карточке
 * - eyebrow — маленькая зелёная надпись капсом над заголовком
 * - body — обычный текст
 * - muted — серо-зелёный поясняющий текст
 * - latin — латинское название курсивом
 * - label — жирная подпись (кнопки, бейджи)
 */
type Kind = "hero" | "title" | "section" | "card" | "eyebrow" | "body" | "muted" | "latin" | "label";

export function AppText({ kind = "body", style, ...rest }: TextProps & { kind?: Kind }) {
  return <Text {...rest} style={[styles[kind], style]} />;
}

const styles = StyleSheet.create({
  hero: { fontFamily: fonts.display, fontSize: 38, lineHeight: 42, letterSpacing: -1.6, color: colors.ink },
  title: { fontFamily: fonts.display, fontSize: 32, lineHeight: 37, letterSpacing: -1.2, color: colors.ink },
  section: { fontFamily: fonts.display, fontSize: 26, lineHeight: 31, letterSpacing: -1, color: colors.ink },
  card: { fontFamily: fonts.displayBold, fontSize: 20, lineHeight: 25, letterSpacing: -0.6, color: colors.ink },
  eyebrow: {
    fontFamily: fonts.bodyBold,
    fontSize: 11,
    letterSpacing: 2,
    textTransform: "uppercase",
    color: colors.accent,
  },
  body: { fontFamily: fonts.body, fontSize: 15, lineHeight: 22, color: colors.ink },
  muted: { fontFamily: fonts.body, fontSize: 14, lineHeight: 21, color: colors.muted },
  latin: { fontFamily: fonts.bodyItalic, fontSize: 14, lineHeight: 20, color: colors.muted },
  label: { fontFamily: fonts.bodyBold, fontSize: 14, lineHeight: 20, color: colors.ink },
});
