import { Pressable, StyleSheet, View } from "react-native";
import { AppText } from "@/components/AppText";
import { Icon } from "@/components/Icon";
import { colors, space } from "@/constants/theme";

type Props = {
  eyebrow: string;
  title: string;
  /** Текст ссылки справа, например «Открыть каталог». */
  action?: string;
  onAction?: () => void;
};

/** 📌 Заголовок раздела: маленькая надпись + большой заголовок + ссылка справа. */
export function SectionTitle({ eyebrow, title, action, onAction }: Props) {
  return (
    <View style={styles.row}>
      <View style={styles.texts}>
        <AppText kind="eyebrow">{eyebrow}</AppText>
        <AppText kind="section">{title}</AppText>
      </View>
      {action && onAction ? (
        <Pressable onPress={onAction} style={styles.action} accessibilityRole="link">
          <AppText kind="label" style={{ color: colors.accent }}>
            {action}
          </AppText>
          <Icon name="arrow" size={16} color={colors.accent} />
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "flex-end", justifyContent: "space-between", gap: space.s, flexWrap: "wrap" },
  texts: { gap: 2, flexShrink: 1 },
  action: { flexDirection: "row", alignItems: "center", gap: 6, minHeight: 40 },
});
