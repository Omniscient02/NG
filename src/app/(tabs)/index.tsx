import { Image } from "expo-image";
import { router } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { AppText } from "@/components/AppText";
import { Button } from "@/components/Button";
import { Header } from "@/components/Header";
import { Icon } from "@/components/Icon";
import { Panel } from "@/components/Panel";
import { PlantCard } from "@/components/PlantCard";
import { Screen } from "@/components/Screen";
import { SearchField } from "@/components/SearchField";
import { SectionTitle } from "@/components/SectionTitle";
import { colors, fonts, radius, space } from "@/constants/theme";
import { findPlant, heroImage, plants } from "@/data/plants";
import { t } from "@/i18n";
import { useFavorites } from "@/lib/favorites";

/** 🏡 Главный экран — первое, что видно, когда открываешь приложение. */
export default function HomeScreen() {
  const [query, setQuery] = useState("");
  const { recent } = useFavorites();
  const featured = plants[0];
  const recentPlants = recent.map(findPlant).filter((plant) => plant !== undefined);

  return (
    <Screen>
      <Header />

      {/* Заголовок и поиск */}
      <View style={styles.intro}>
        <View style={styles.eyebrowRow}>
          <View style={styles.dot} />
          <AppText kind="eyebrow">{t.home.eyebrow}</AppText>
        </View>
        <AppText kind="hero">{t.home.title}</AppText>
        <AppText kind="muted">{t.home.subtitle}</AppText>
      </View>
      <SearchField
        value={query}
        onChange={setQuery}
        placeholder={t.home.search}
        onSubmit={() => router.push({ pathname: "/catalog", params: { q: query } })}
      />

      {/* Большая карточка «Растение дня» */}
      {featured ? (
        <View style={styles.hero}>
          <Image source={heroImage} style={StyleSheet.absoluteFill} contentFit="cover" />
          <View style={styles.heroShade} />
          <AppText style={styles.heroCaption}>{t.plant.illustrationShort}</AppText>
          <View style={styles.heroChip}>
            <Icon name="sparkle" size={13} color={colors.cream} />
            <AppText style={styles.heroChipText}>{t.home.featured}</AppText>
          </View>
          <View style={styles.heroBottom}>
            <AppText style={styles.heroName}>{featured.nameRu}</AppText>
            <AppText style={styles.heroLatin}>{featured.scientificName}</AppText>
            <Pressable
              style={styles.heroButton}
              onPress={() => router.push({ pathname: "/plant/[id]", params: { id: featured.id } })}
              accessibilityRole="button"
            >
              <AppText kind="label" style={{ color: colors.action }}>
                {t.home.featuredButton}
              </AppText>
              <Icon name="arrow" size={17} color={colors.action} />
            </Pressable>
          </View>
        </View>
      ) : null}

      {/* Карточка «Что здесь растёт?» */}
      <View style={styles.recognition}>
        <View style={styles.recognitionIcon}>
          <Icon name="scan" size={28} color={colors.accent} />
        </View>
        <AppText kind="eyebrow">{t.home.recognitionEyebrow}</AppText>
        <AppText kind="section">{t.home.recognitionTitle}</AppText>
        <AppText kind="muted">{t.home.recognitionText}</AppText>
        <View style={styles.recognitionButton}>
          <Button title={t.home.recognitionButton} icon="camera" arrow onPress={() => router.push("/identify")} />
        </View>
      </View>

      {/* Из полевого справочника */}
      <SectionTitle
        eyebrow={t.home.guideEyebrow}
        title={t.home.guideTitle}
        action={t.home.guideAction}
        onAction={() => router.push("/catalog")}
      />
      {plants.slice(0, 3).map((plant) => (
        <PlantCard key={plant.id} plant={plant} />
      ))}

      {/* Недавно смотрели */}
      <SectionTitle eyebrow={t.home.recentEyebrow} title={t.home.recentTitle} />
      {recentPlants.length > 0 ? (
        recentPlants.map((plant) => <PlantCard key={plant.id} plant={plant} />)
      ) : (
        <Panel>
          <AppText kind="muted">{t.home.recentEmpty}</AppText>
        </Panel>
      )}

      {/* Две познавательные карточки */}
      <Panel>
        <AppText kind="eyebrow">{t.home.rareEyebrow}</AppText>
        <AppText kind="section" style={styles.smallSection}>
          {t.home.rareTitle}
        </AppText>
        <AppText kind="muted">{t.home.rareText}</AppText>
      </Panel>
      <View style={styles.leave}>
        <AppText kind="eyebrow">{t.home.leaveEyebrow}</AppText>
        <AppText kind="section" style={styles.smallSection}>
          {t.home.leaveTitle}
        </AppText>
        <AppText kind="muted">{t.home.leaveText}</AppText>
      </View>

      <AppText kind="muted">{t.home.demoNote}</AppText>
    </Screen>
  );
}

const styles = StyleSheet.create({
  intro: { gap: space.s, marginTop: space.s },
  eyebrowRow: { flexDirection: "row", alignItems: "center", gap: space.s },
  dot: { width: 7, height: 7, borderRadius: 4, backgroundColor: colors.accent },
  hero: {
    minHeight: 300,
    borderRadius: radius.l,
    overflow: "hidden",
    backgroundColor: colors.forest,
    padding: space.l,
    justifyContent: "space-between",
  },
  heroShade: { position: "absolute", top: 0, right: 0, bottom: 0, left: 0, backgroundColor: "rgba(20,38,27,0.55)" },
  heroChip: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 6,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: "rgba(210,226,204,0.35)",
    backgroundColor: "rgba(33,58,43,0.85)",
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  heroChipText: { fontFamily: fonts.bodyBold, fontSize: 11, letterSpacing: 1.4, textTransform: "uppercase", color: colors.cream },
  heroBottom: { gap: 2 },
  heroCaption: {
    position: "absolute",
    right: 14,
    bottom: 12,
    fontFamily: fonts.bodyMedium,
    fontSize: 11,
    color: "rgba(255,254,247,0.75)",
  },
  heroName: { fontFamily: fonts.display, fontSize: 38, lineHeight: 44, letterSpacing: -1.6, color: colors.cream },
  heroLatin: { fontFamily: fonts.displayItalic, fontSize: 16, color: "#E0EADB" },
  heroButton: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: space.s,
    marginTop: space.m,
    minHeight: 44,
    paddingHorizontal: space.m,
    borderRadius: radius.pill,
    backgroundColor: colors.cream,
  },
  recognition: {
    backgroundColor: colors.sage,
    borderColor: colors.sageLine,
    borderWidth: 1,
    borderRadius: radius.l,
    padding: space.l,
    gap: 6,
  },
  recognitionIcon: {
    width: 52,
    height: 52,
    borderRadius: 15,
    backgroundColor: "#F6FAEF",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: space.m,
  },
  recognitionButton: { marginTop: space.s },
  smallSection: { fontSize: 23, lineHeight: 28 },
  leave: { backgroundColor: colors.soft, borderRadius: radius.l, padding: space.l, gap: space.s },
});
