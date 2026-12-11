import { Pressable, StyleSheet } from "react-native";
import { AppText } from "@/components/AppText";
import { colors, radius, space } from "@/constants/theme";

/** 🟢 Кнопка-фильтр. Выбранная — тёмно-зелёная, остальные — светлые. */
export function Chip({ label, active, onPress }: { label: string; active: boolean; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.chip, active && styles.active]}
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
    >
      <AppText kind="label" style={{ color: active ? colors.onAction : colors.accent }}>
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    minHeight: 40,
    justifyContent: "center",
    paddingHorizontal: space.m,
    borderRadius: radius.pill,
    backgroundColor: colors.soft,
  },
  active: { backgroundColor: colors.action },
});
