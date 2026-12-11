import { InfoCard } from "@/components/InfoCard";
import { Screen } from "@/components/Screen";
import { Title } from "@/components/Title";
import { t } from "@/i18n";

/** 💚 Избранное — растения, которые человек отметил сердечком. Заработает вместе с каталогом. */
export default function FavoritesScreen() {
  return (
    <Screen>
      <Title>{t.favorites.title}</Title>
      <InfoCard emoji="💚" title={t.favorites.emptyTitle} text={t.favorites.emptyText} />
    </Screen>
  );
}
