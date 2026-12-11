import { StyleSheet, View } from "react-native";
import { AppText } from "@/components/AppText";
import { colors, radius, space } from "@/constants/theme";

/** 🏷️ Маленькая зелёная плашка с точкой, например «Статус не проверен». */
export function Badge({ text }: { text: string }) {
  return (
    <View style={styles.badge}>
      <View style={styles.dot} />
      <AppText kind="label" style={styles.text}>
        {text}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 6,
    backgroundColor: colors.soft,
    borderRadius: radius.pill,
    paddingHorizontal: 10,
    paddingVertical: space.xs,
  },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.accent },
  text: { fontSize: 12, lineHeight: 16, color: colors.accent },
});
