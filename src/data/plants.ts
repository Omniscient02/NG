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
