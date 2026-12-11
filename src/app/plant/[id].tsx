import { Stack, useLocalSearchParams } from "expo-router";
import { Text } from "react-native";
import { InfoCard } from "@/components/InfoCard";
import { Screen } from "@/components/Screen";
import { Title } from "@/components/Title";
import { colors } from "@/constants/theme";
import { findPlant } from "@/data/plants";
import { t } from "@/i18n";

/**
 * 🌸 Страница одного растения.
 * [id] в имени файла значит: эта страница работает для любого растения,
 * а какое именно — берём из адреса, например /plant/tulipa-greigii.
 */
export default function PlantScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const plant = findPlant(id);

  if (!plant) {
    return (
      <Screen>
        <InfoCard emoji="🤷" title={t.plant.notFound} />
      </Screen>
    );
  }

  return (
    <Screen>
      <Stack.Screen options={{ title: plant.nameRu }} />
      <Title>{plant.nameRu}</Title>
      <Text style={{ fontStyle: "italic", color: colors.textSoft }}>{plant.scientificName}</Text>
      {/* Необязательные поля показываем, только если они заполнены */}
      {plant.description ? <InfoCard title="Описание" text={plant.description} /> : null}
      {plant.habitat ? <InfoCard title="Где растёт" text={plant.habitat} /> : null}
      {plant.floweringPeriod ? <InfoCard title="Когда цветёт" text={plant.floweringPeriod} /> : null}
    </Screen>
  );
}
