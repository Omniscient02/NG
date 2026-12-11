import { StyleSheet, Text } from "react-native";
import { colors } from "@/constants/theme";

/** Большой заголовок экрана. */
export function Title({ children }: { children: string }) {
  return <Text style={styles.title}>{children}</Text>;
}

const styles = StyleSheet.create({
  title: { fontSize: 28, fontWeight: "800", color: colors.greenDark },
});
