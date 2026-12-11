import * as ImagePicker from "expo-image-picker";

/** То, что выбрал человек: фото или видео и где лежит файл. */
export type PickedMedia = {
  uri: string;
  type: "photo" | "video";
};

/** Как получить картинку: сфотографировать, снять видео или взять из галереи. */
export type PickMode = "photo" | "video" | "gallery";

/** Видео длиннее этого не берём: для распознавания хватит и пары секунд. */
const MAX_VIDEO_SECONDS = 15;

/**
 * Открывает камеру или галерею и возвращает выбранный файл.
 * Если человек передумал — вернёт null.
 * Если не дал разрешение — выбросит ошибку "no-permission".
 */
export async function pickMedia(mode: PickMode): Promise<PickedMedia | null> {
  const permission =
    mode === "gallery"
      ? await ImagePicker.requestMediaLibraryPermissionsAsync()
      : await ImagePicker.requestCameraPermissionsAsync();

  if (!permission.granted) {
    throw new Error("no-permission");
  }

  const options: ImagePicker.ImagePickerOptions = {
    mediaTypes: mode === "photo" ? ["images"] : mode === "video" ? ["videos"] : ["images", "videos"],
    quality: 0.8,
    videoMaxDuration: MAX_VIDEO_SECONDS,
  };

  const result =
    mode === "gallery"
      ? await ImagePicker.launchImageLibraryAsync(options)
      : await ImagePicker.launchCameraAsync(options);

  if (result.canceled) return null;

  const asset = result.assets[0];
  return { uri: asset.uri, type: asset.type === "video" ? "video" : "photo" };
}
