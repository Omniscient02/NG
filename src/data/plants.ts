import type { Plant, PlantGroup } from "@/types/plant";

/**
 * 📚 Список растений.
 *
 * ⚠️ Сейчас здесь ДЕМОНСТРАЦИОННЫЕ записи из макета Figma (isDemo: true).
 * Названия видов настоящие, а вот регионы, охранные статусы и описания
 * ещё не проверены по Красной книге РК — поэтому они помечены как непроверенные.
 * Картинки — иллюстрации из макета, а не фото этих видов.
 *
 * Когда проверим растение по источнику, заполняем поля, добавляем источник
 * в sources и ставим isDemo: false. Позже этот список переедет в Supabase.
 */
export const plants: Plant[] = [
  {
    id: "tulipa-greigii",
    nameRu: "Тюльпан Грейга",
    nameKk: "Грейг қызғалдағы",
    scientificName: "Tulipa greigii",
    group: "flowers",
    region: "Южный Казахстан",
    isDemo: true,
    photo: { source: require("../../assets/plants/0.webp"), illustrative: true },
    shortDescription: "Демо-запись. Сведения о виде ещё не проверены.",
    statuses: [],
    sources: [],
  },
  {
    id: "malus-sieversii",
    nameRu: "Яблоня Сиверса",
    nameKk: "Сиверс алмасы",
    scientificName: "Malus sieversii",
    group: "trees",
    region: "Юго-Восточный Казахстан",
    isDemo: true,
    photo: { source: require("../../assets/plants/1.webp"), illustrative: true },
    shortDescription: "Демо-запись. Сведения о виде ещё не проверены.",
    statuses: [],
    sources: [],
  },
  {
    id: "tulipa-schrenkii",
    nameRu: "Тюльпан Шренка",
    nameKk: "Шренк қызғалдағы",
    scientificName: "Tulipa schrenkii",
    group: "flowers",
    region: "Северный Казахстан",
    isDemo: true,
    photo: { source: require("../../assets/plants/2.webp"), illustrative: true },
    shortDescription: "Демо-запись. Сведения о виде ещё не проверены.",
    statuses: [],
    sources: [],
  },
  {
    id: "pulsatilla-patens",
    nameRu: "Прострел раскрытый",
    scientificName: "Pulsatilla patens",
    group: "herbs",
    region: "Северный Казахстан",
    isDemo: true,
    photo: { source: require("../../assets/plants/3.webp"), illustrative: true },
    shortDescription: "Демо-запись. Сведения о виде ещё не проверены.",
    statuses: [],
    sources: [],
  },
  {
    id: "picea-schrenkiana",
    nameRu: "Ель Шренка",
    nameKk: "Шренк шыршасы",
    scientificName: "Picea schrenkiana",
    group: "trees",
    region: "Юго-Восточный Казахстан",
    isDemo: true,
    photo: { source: require("../../assets/plants/4.webp"), illustrative: true },
    shortDescription: "Демо-запись. Сведения о виде ещё не проверены.",
    statuses: [],
    sources: [],
  },
  {
    id: "allium-giganteum",
    nameRu: "Лук гигантский",
    scientificName: "Allium giganteum",
    group: "other",
    region: "Южный Казахстан",
    isDemo: true,
    photo: { source: require("../../assets/plants/5.webp"), illustrative: true },
    shortDescription: "Демо-запись. Сведения о виде ещё не проверены.",
    statuses: [],
    sources: [],
  },
];

/** Картинка для большой карточки на главной (иллюстрация). */
export const heroImage = require("../../assets/plants/hero.webp");

/** Названия групп по-русски — для фильтра. */
export const groupNames: Record<PlantGroup, string> = {
  flowers: "Цветы",
  trees: "Деревья",
  herbs: "Травы",
  other: "Другие",
};

/** Все регионы, которые встречаются в списке, — для фильтра. */
export const regions = [...new Set(plants.map((plant) => plant.region))];

/** Найти растение по его id. Если такого нет — вернёт undefined. */
export function findPlant(id: string): Plant | undefined {
  return plants.find((plant) => plant.id === id);
}

/**
 * Найти растение по латинскому названию — так мы связываем ответ ИИ с нашим каталогом.
 * Сравниваем без учёта больших и маленьких букв.
 */
export function findPlantByScientificName(name: string): Plant | undefined {
  const wanted = name.trim().toLowerCase();
  return plants.find((plant) => plant.scientificName.trim().toLowerCase() === wanted);
}

/** Поиск по русскому, казахскому и латинскому названию. */
export function searchPlants(query: string, group: PlantGroup | "all", region: string | "all"): Plant[] {
  const text = query.trim().toLowerCase();
  return plants.filter((plant) => {
    const names = `${plant.nameRu} ${plant.nameKk ?? ""} ${plant.scientificName}`.toLowerCase();
    return (
      names.includes(text) &&
      (group === "all" || plant.group === group) &&
      (region === "all" || plant.region === region)
    );
  });
}
