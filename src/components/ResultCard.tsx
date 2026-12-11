import { router } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { Button } from "@/components/Button";
import { colors, radius, space } from "@/constants/theme";
import { findPlantByScientificName } from "@/data/plants";
import { t } from "@/i18n";
import type { Candidate } from "@/services/recognition";

type Props = {
  candidate: Candidate;
  /** true — ИИ уверен, false — это только догадка. */
  sure: boolean;
};

/** 🏷️ Плашка с ответом ИИ поверх камеры. */
export function ResultCard({ candidate, sure }: Props) {
  // Ищем это растение в нашем каталоге по латинскому названию.
  const plant = findPlantByScientificName(candidate.scientificName);
  const percent = Math.round(candidate.score * 100);
  const name = plant?.nameRu ?? candidate.commonName ?? candidate.scientificName;

  return (
    <View style={styles.card}>
      <Text style={styles.label}>{sure ? t.scan.looksLike : t.scan.maybe}</Text>
      <Text style={styles.name}>{name}</Text>
      {/* Латинское название пишем отдельно, только если сверху уже не оно */}
      {name !== candidate.scientificName ? (
        <Text style={styles.latin}>{candidate.scientificName}</Text>
      ) : null}
      <Text style={styles.percent}>
        {t.scan.confidence}: {percent}%
      </Text>

      {plant ? (
        <Button
          title={t.scan.openCard}
          onPress={() => router.push({ pathname: "/plant/[id]", params: { id: plant.id } })}
        />
      ) : (
        <Text style={styles.note}>{t.scan.notInCatalog}</Text>
      )}
      <Text style={styles.note}>{t.scan.aiDisclaimer}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: radius.l,
    padding: space.l,
    gap: space.xs,
  },
  label: { fontSize: 13, fontWeight: "600", color: colors.green },
  name: { fontSize: 22, fontWeight: "800", color: colors.text },
  latin: { fontSize: 15, fontStyle: "italic", color: colors.textSoft },
  percent: { fontSize: 15, fontWeight: "600", color: colors.greenDark, marginBottom: space.s },
  note: { fontSize: 13, lineHeight: 18, color: colors.textSoft },
});
