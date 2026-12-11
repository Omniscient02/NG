import { getDictionary } from "@/i18n";

/**
 * Временная главная страница.
 * Настоящую главную сделаем на Этапе 2 по макету из Figma.
 */
export default function HomePage() {
  const t = getDictionary();

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
      <h1 className="text-4xl font-semibold">{t.home.title}</h1>
      <p className="text-lg">{t.home.subtitle}</p>
      <p className="text-sm opacity-70">{t.home.status}</p>
    </main>
  );
}
