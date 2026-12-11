import { Pressable, StyleSheet, Text } from "react-native";
import { colors, radius, space } from "@/constants/theme";

type Props = {
  title: string;
  onPress: () => void;
  /** "main" — зелёная кнопка, "soft" — светлая. */
  look?: "main" | "soft";
};

/** Кнопка. Одна на всё приложение, чтобы все кнопки были одинаковыми. */
export function Button({ title, onPress, look = "main" }: Props) {
  const isMain = look === "main";
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.button,
        isMain ? styles.main : styles.soft,
        pressed && styles.pressed,
      ]}
    >
      <Text style={[styles.text, { color: isMain ? colors.white : colors.greenDark }]}>
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: space.m,
    paddingHorizontal: space.l,
    borderRadius: radius.m,
    alignItems: "center",
  },
  main: { backgroundColor: colors.green },
  soft: { backgroundColor: colors.greenLight, borderWidth: 1, borderColor: colors.border },
  pressed: { opacity: 0.8 },
  text: { fontSize: 17, fontWeight: "600" },
});
