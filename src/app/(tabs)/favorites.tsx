import { router } from "expo-router";
import { EmptyState } from "@/components/EmptyState";
import { PlantCard } from "@/components/PlantCard";
import { Screen } from "@/components/Screen";
import { findPlant } from "@/data/plants";
import { t } from "@/i18n";
import { useFavorites } from "@/lib/favorites";

/** 💚 Избранное — растения, отмеченные сердечком. Сохраняются в телефоне. */
export default function FavoritesScreen() {
  const { favorites } = useFavorites();
  const saved = favorites.map(findPlant).filter((plant) => plant !== undefined);

  return (
    <Screen eyebrow={t.favorites.eyebrow} title={t.favorites.title} description={t.favorites.count(saved.length)}>
      {saved.length > 0 ? (
        saved.map((plant) => <PlantCard key={plant.id} plant={plant} />)
      ) : (
        <EmptyState
          icon="heart"
          title={t.favorites.emptyTitle}
          text={t.favorites.emptyText}
          action={t.favorites.toCatalog}
          onAction={() => router.push("/catalog")}
        />
      )}
    </Screen>
  );
}
