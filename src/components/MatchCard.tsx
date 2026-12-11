import { router } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";
import { AppText } from "@/components/AppText";
import { Badge } from "@/components/Badge";
import { Icon } from "@/components/Icon";
import { Panel } from "@/components/Panel";
import { colors, space } from "@/constants/theme";
import { findPlantByScientificName } from "@/data/plants";
import { t } from "@/i18n";
import type { Candidate } from "@/services/recognition";

/** 🏷️ Один вариант ответа ИИ: название, процент уверенности и ссылка на карточку. */
export function MatchCard({ candidate }: { candidate: Candidate }) {
  // Ищем это растение в нашем каталоге по латинскому названию.
  const plant = findPlantByScientificName(candidate.scientificName);
  const name = plant?.nameRu ?? candidate.commonName ?? candidate.scientificName;
  const percent = Math.round(candidate.score * 100);

  return (
    <Panel>
      <View style={styles.top}>
        <Badge text={t.identify.match} />
        <AppText kind="label" style={{ color: colors.accent }}>
          {t.identify.confidence(percent)}
        </AppText>
      </View>
      <AppText kind="card">{name}</AppText>
      {name !== candidate.scientificName ? <AppText kind="latin">{candidate.scientificName}</AppText> : null}

      {plant ? (
        <Pressable
          style={styles.link}
          onPress={() => router.push({ pathname: "/plant/[id]", params: { id: plant.id } })}
          accessibilityRole="link"
        >
          <AppText kind="label" style={{ color: colors.accent }}>
            {t.identify.open}
          </AppText>
          <Icon name="arrow" size={17} color={colors.accent} />
        </Pressable>
      ) : (
        <AppText kind="muted">{t.identify.notInCatalog}</AppText>
      )}
    </Panel>
  );
}

const styles = StyleSheet.create({
  top: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: space.s },
  link: { flexDirection: "row", alignItems: "center", gap: space.s, minHeight: 40 },
});
