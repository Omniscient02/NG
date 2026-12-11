import { Image } from "expo-image";
import { useLocalSearchParams } from "expo-router";
import { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import { AppText } from "@/components/AppText";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { EmptyState } from "@/components/EmptyState";
import { Panel } from "@/components/Panel";
import { Screen } from "@/components/Screen";
import { colors, fonts, radius, space } from "@/constants/theme";
import { findPlant } from "@/data/plants";
import { t } from "@/i18n";
import { useFavorites } from "@/lib/favorites";

/**
 * 🌸 Страница одного растения.
 * [id] в имени файла значит: эта страница работает для любого растения,
 * а какое именно — берём из адреса, например /plant/tulipa-greigii.
 */
export default function PlantScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const plant = findPlant(id);
  const { isFavorite, toggleFavorite, markViewed } = useFavorites();

  // Запоминаем, что это растение недавно смотрели.
  useEffect(() => {
    if (plant) markViewed(plant.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [plant?.id]);

  if (!plant) {
    return (
      <Screen topInset={false}>
        <EmptyState icon="leaf" title={t.plant.notFound} text="" />
      </Screen>
    );
  }

  const saved = isFavorite(plant.id);
  const s = t.plant.sections;
  const sourcesText =
    plant.sources.length > 0 ? plant.sources.map((source) => source.title).join("\n") : t.plant.sourcesDemo;

  // Разделы карточки. Если проверенных сведений нет — честно пишем об этом.
  const sections: [string, string][] = [
    [s.description, plant.description ?? t.plant.notVerified],
    [s.habitat, plant.habitat ?? (plant.isDemo ? t.plant.regionDemo(plant.region) : t.plant.notVerified)],
    [s.threats, plant.threats ?? t.plant.notVerified],
    [s.protection, plant.protection ?? t.plant.notVerified],
    [s.sources, sourcesText],
  ];

  return (
    <Screen topInset={false}>
      <View style={styles.card}>
        {plant.photo ? (
          <View>
            <Image source={plant.photo.source} style={styles.photo} contentFit="cover" />
            {plant.photo.illustrative ? (
              <AppText style={styles.caption}>{t.plant.illustration}</AppText>
            ) : null}
          </View>
        ) : null}
        <View style={styles.body}>
          <Badge text={plant.isDemo ? t.plant.demo : t.plant.verified} />
          <AppText kind="title">{plant.nameRu}</AppText>
          <AppText style={styles.latin}>{plant.scientificName}</AppText>

          <View style={styles.names}>
            {[
              [t.plant.namesRu, plant.nameRu],
              [t.plant.namesKk, plant.nameKk ?? t.plant.pending],
              [t.plant.namesLatin, plant.scientificName],
            ].map(([label, value]) => (
              <View key={label} style={styles.nameRow}>
                <AppText kind="label" style={{ color: colors.accent }}>
                  {label}
                </AppText>
                <AppText kind="body">{value}</AppText>
              </View>
            ))}
          </View>

          <Button
            title={saved ? t.plant.removeFavorite : t.plant.addFavorite}
            icon="heart"
            onPress={() => toggleFavorite(plant.id)}
          />
        </View>
      </View>

      {sections.map(([title, text]) => (
        <Panel key={title}>
          <AppText kind="card" style={styles.sectionTitle}>
            {title}
          </AppText>
          <AppText kind="muted">{text}</AppText>
        </Panel>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.l,
    borderWidth: 1,
    borderColor: colors.line,
    overflow: "hidden",
  },
  photo: { width: "100%", height: 245, backgroundColor: colors.soft },
  caption: {
    position: "absolute",
    left: 10,
    bottom: 10,
    fontFamily: fonts.bodyMedium,
    fontSize: 11,
    color: colors.cream,
    backgroundColor: "rgba(20,38,27,0.7)",
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
    overflow: "hidden",
  },
  body: { padding: space.l, gap: space.s },
  latin: { fontFamily: fonts.displayItalic, fontSize: 18, color: colors.muted },
  names: { gap: space.s, marginVertical: space.s },
  nameRow: { gap: 2 },
  sectionTitle: { fontFamily: fonts.display, fontSize: 21 },
});
