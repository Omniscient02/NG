import { router } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { Button } from "@/components/Button";
import { InfoCard } from "@/components/InfoCard";
import { Screen } from "@/components/Screen";
import { colors, radius, space } from "@/constants/theme";
import { t } from "@/i18n";

/** 🏡 Главный экран — первое, что видит человек, открыв приложение. */
export default function HomeScreen() {
  return (
    <Screen>
      <View style={styles.hero}>
        <Text style={styles.heroEmoji}>🌷🌿🌼</Text>
        <Text style={styles.title}>{t.home.title}</Text>
        <Text style={styles.subtitle}>{t.home.subtitle}</Text>
        <Text style={styles.intro}>{t.home.intro}</Text>
      </View>

      <Button title={t.home.toScan} onPress={() => router.push("/scan")} />
      <Button title={t.home.toCatalog} look="soft" onPress={() => router.push("/catalog")} />

      <InfoCard emoji="🛡️" title={t.home.whyTitle} text={t.home.whyText} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    backgroundColor: colors.greenLight,
    borderRadius: radius.l,
    padding: space.l,
    gap: space.s,
    alignItems: "center",
  },
  heroEmoji: { fontSize: 44 },
  title: { fontSize: 34, fontWeight: "800", color: colors.greenDark },
  subtitle: { fontSize: 17, fontWeight: "600", color: colors.green },
  intro: { fontSize: 15, lineHeight: 22, color: colors.textSoft, textAlign: "center" },
});
