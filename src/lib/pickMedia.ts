import * as ImagePicker from "expo-image-picker";

/**
 * 🖼️ Открывает галерею и возвращает путь к выбранному фото.
 * Если человек передумал — вернёт null.
 * Если не дал разрешение — выбросит ошибку "no-permission".
 */
export async function pickPhotoFromGallery(): Promise<string | null> {
  const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (!permission.granted) throw new Error("no-permission");

  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ["images"],
    quality: 0.8, // заодно превращает фото в JPEG — такой формат понимает распознавание
  });

  if (result.canceled) return null;
  return result.assets[0].uri;
}
