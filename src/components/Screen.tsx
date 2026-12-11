import type { ReactNode } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AppText } from "@/components/AppText";
import { colors, space } from "@/constants/theme";

type Props = {
  children: ReactNode;
  /** Маленькая надпись капсом над заголовком. */
  eyebrow?: string;
  title?: string;
  /** Пояснение под заголовком. */
  description?: string;
  /** false — если экран сам управляет прокруткой. */
  scroll?: boolean;
  /** Отступ сверху под системную строку (не нужен, если сверху уже есть шапка). */
  topInset?: boolean;
};

/** 📄 Обёртка для любого экрана: фон-«бумага», отступы, заголовок и прокрутка. */
export function Screen({ children, eyebrow, title, description, scroll = true, topInset = true }: Props) {
  const header = title ? (
    <View style={styles.header}>
      {eyebrow ? <AppText kind="eyebrow">{eyebrow}</AppText> : null}
      <AppText kind="title">{title}</AppText>
      {description ? <AppText kind="muted">{description}</AppText> : null}
    </View>
  ) : null;

  return (
    <SafeAreaView style={styles.safe} edges={topInset ? ["top"] : []}>
      {scroll ? (
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          {header}
          {children}
        </ScrollView>
      ) : (
        <View style={[styles.content, styles.fill]}>
          {header}
          {children}
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.paper },
  content: { padding: space.m, paddingBottom: space.xl, gap: space.m },
  fill: { flex: 1 },
  header: { gap: 6, marginBottom: space.xs },
});
