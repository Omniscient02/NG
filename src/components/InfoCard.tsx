import type { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";
import { colors, radius, space } from "@/constants/theme";

type Props = {
  emoji?: string;
  title: string;
  text?: string;
  children?: ReactNode;
};

/** Светлая карточка с заголовком и текстом. Подходит для подсказок и пустых экранов. */
export function InfoCard({ emoji, title, text, children }: Props) {
  return (
    <View style={styles.card}>
      {emoji ? <Text style={styles.emoji}>{emoji}</Text> : null}
      <Text style={styles.title}>{title}</Text>
      {text ? <Text style={styles.text}>{text}</Text> : null}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: radius.l,
    borderWidth: 1,
    borderColor: colors.border,
    padding: space.l,
    gap: space.s,
  },
  emoji: { fontSize: 36 },
  title: { fontSize: 18, fontWeight: "700", color: colors.text },
  text: { fontSize: 15, lineHeight: 22, color: colors.textSoft },
});
