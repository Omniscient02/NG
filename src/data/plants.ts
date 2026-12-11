import type { Plant } from "@/types/plant";

/**
 * 📚 Список растений.
 *
 * Пока он пустой — и это специально. Мы добавляем растение только когда
 * нашли о нём проверенные сведения (Красная книга РК, научные статьи)
 * и фото с разрешением автора. Позже этот список переедет в базу Supabase.
 */
export const plants: Plant[] = [];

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
