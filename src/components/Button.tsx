import type { ReactNode } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { AppText } from "@/components/AppText";
import { Icon, type IconName } from "@/components/Icon";
import { colors, radius, space } from "@/constants/theme";

type Props = {
  title: string;
  onPress: () => void;
  /** "main" — тёмно-зелёная кнопка, "light" — светлая с рамкой. */
  look?: "main" | "light";
  /** Иконка слева от текста. */
  icon?: IconName;
  /** Показать стрелочку справа. */
  arrow?: boolean;
  children?: ReactNode;
};

/** 🔘 Кнопка-«таблетка» как в макете. Одна на всё приложение. */
export function Button({ title, onPress, look = "main", icon, arrow }: Props) {
  const isMain = look === "main";
  const textColor = isMain ? colors.onAction : colors.ink;
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [styles.button, isMain ? styles.main : styles.light, pressed && styles.pressed]}
    >
      <View style={styles.row}>
        {icon ? <Icon name={icon} size={18} color={textColor} /> : null}
        <AppText kind="label" style={{ color: textColor }}>
          {title}
        </AppText>
        {arrow ? <Icon name="arrow" size={17} color={textColor} /> : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 46,
    borderRadius: radius.pill,
    paddingHorizontal: space.l,
    justifyContent: "center",
    alignSelf: "flex-start",
  },
  main: { backgroundColor: colors.action },
  light: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.line },
  pressed: { opacity: 0.85 },
  row: { flexDirection: "row", alignItems: "center", gap: space.s },
});
