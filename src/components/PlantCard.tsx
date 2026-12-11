import { Image } from "expo-image";
import { router } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";
import { AppText } from "@/components/AppText";
import { Badge } from "@/components/Badge";
import { Icon } from "@/components/Icon";
import { colors, fonts, radius, space } from "@/constants/theme";
import { t } from "@/i18n";
import { useFavorites } from "@/lib/favorites";
import type { Plant } from "@/types/plant";

/** 🌷 Карточка растения: картинка, статус, название и сердечко «в избранное». */
export function PlantCard({ plant }: { plant: Plant }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const saved = isFavorite(plant.id);

  return (
    <View style={styles.card}>
      <Pressable
        onPress={() => router.push({ pathname: "/plant/[id]", params: { id: plant.id } })}
        accessibilityRole="button"
        accessibilityLabel={plant.nameRu}
      >
        {plant.photo ? (
          <View>
            <Image source={plant.photo.source} style={styles.photo} contentFit="cover" />
            {plant.photo.illustrative ? <AppText style={styles.caption}>{t.plant.illustrationShort}</AppText> : null}
          </View>
        ) : (
          <View style={[styles.photo, styles.noPhoto]}>
            <Icon name="leaf" color={colors.muted} />
          </View>
        )}
        <View style={styles.body}>
          <Badge text={plant.isDemo ? t.plant.unverified : t.plant.verified} />
          <AppText kind="card">{plant.nameRu}</AppText>
          <AppText kind="latin">{plant.scientificName}</AppText>
        </View>
      </Pressable>

      <Pressable
        onPress={() => toggleFavorite(plant.id)}
        style={styles.heart}
        accessibilityRole="button"
        accessibilityLabel={saved ? t.plant.removeFavorite : t.plant.addFavorite}
      >
        <Icon name="heart" size={19} filled={saved} color={colors.ink} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.m,
    borderWidth: 1,
    borderColor: colors.line,
    overflow: "hidden",
  },
  photo: { width: "100%", aspectRatio: 1.9, backgroundColor: colors.soft },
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
    paddingVertical: 2,
    overflow: "hidden",
  },
  noPhoto: { alignItems: "center", justifyContent: "center" },
  body: { padding: space.m, gap: 6 },
  heart: {
    position: "absolute",
    top: 10,
    right: 10,
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
});
