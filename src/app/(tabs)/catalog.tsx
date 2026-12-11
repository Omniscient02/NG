import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet } from "react-native";
import { AppText } from "@/components/AppText";
import { Chip } from "@/components/Chip";
import { EmptyState } from "@/components/EmptyState";
import { PlantCard } from "@/components/PlantCard";
import { Screen } from "@/components/Screen";
import { SearchField } from "@/components/SearchField";
import { space } from "@/constants/theme";
import { groupNames, regions, searchPlants } from "@/data/plants";
import { t } from "@/i18n";
import type { PlantGroup } from "@/types/plant";

const groups = Object.keys(groupNames) as PlantGroup[];

/** 📖 Каталог: поиск по названию, фильтры по группе и региону, список карточек. */
export default function CatalogScreen() {
  // Если пришли с главной с поиском — подставляем текст поиска.
  const { q } = useLocalSearchParams<{ q?: string }>();
  const [query, setQuery] = useState(q ?? "");
  const [group, setGroup] = useState<PlantGroup | "all">("all");
  const [region, setRegion] = useState<string>("all");

  // Если с главной пришёл новый поиск — подставляем его (так React советует делать без useEffect).
  const [lastQ, setLastQ] = useState(q);
  if (q !== lastQ) {
    setLastQ(q);
    setQuery(q ?? "");
  }

  const found = searchPlants(query, group, region);

  function reset() {
    setQuery("");
    setGroup("all");
    setRegion("all");
  }

  return (
    <Screen eyebrow={t.catalog.eyebrow} title={t.catalog.title} description={t.catalog.description}>
      <SearchField value={query} onChange={setQuery} placeholder={t.catalog.search} />

      {/* Фильтр по группе */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
        <Chip label={t.catalog.allGroups} active={group === "all"} onPress={() => setGroup("all")} />
        {groups.map((item) => (
          <Chip key={item} label={groupNames[item]} active={group === item} onPress={() => setGroup(item)} />
        ))}
      </ScrollView>

      {/* Фильтр по региону */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
        <Chip label={t.catalog.allRegions} active={region === "all"} onPress={() => setRegion("all")} />
        {regions.map((item) => (
          <Chip key={item} label={item} active={region === item} onPress={() => setRegion(item)} />
        ))}
      </ScrollView>

      <AppText kind="muted">{t.catalog.count(found.length)}</AppText>

      {found.length > 0 ? (
        found.map((plant) => <PlantCard key={plant.id} plant={plant} />)
      ) : (
        <EmptyState
          icon="search"
          title={t.catalog.emptyTitle}
          text={t.catalog.emptyText}
          action={t.catalog.reset}
          onAction={reset}
        />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  chips: { gap: space.s },
});
