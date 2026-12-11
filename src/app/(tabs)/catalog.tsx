import { Link } from "expo-router";
import { Text } from "react-native";
import { InfoCard } from "@/components/InfoCard";
import { Screen } from "@/components/Screen";
import { Title } from "@/components/Title";
import { plants } from "@/data/plants";
import { t } from "@/i18n";

/** 🌿 Каталог — список всех растений. Нажмёшь на растение — откроется его страница. */
export default function CatalogScreen() {
  return (
    <Screen>
      <Title>{t.catalog.title}</Title>

      {plants.length === 0 ? (
        <InfoCard emoji="🔎" title={t.catalog.emptyTitle} text={t.catalog.emptyText} />
      ) : (
        plants.map((plant) => (
          <Link key={plant.id} href={{ pathname: "/plant/[id]", params: { id: plant.id } }}>
            <InfoCard title={plant.nameRu} text={plant.shortDescription}>
              <Text style={{ fontStyle: "italic" }}>{plant.scientificName}</Text>
            </InfoCard>
          </Link>
        ))
      )}
    </Screen>
  );
}
