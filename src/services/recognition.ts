import { Platform } from "react-native";

/**
 * 🤖 Связь приложения с распознаванием растений.
 *
 * Приложение не говорит с ИИ напрямую. Оно отправляет фото на наш сервер
 * (функция identify-plant в Supabase), а уже сервер спрашивает Pl@ntNet.
 * Так секретный ключ никогда не попадает в телефон.
 */

/** Один вариант ответа: что это может быть и насколько ИИ уверен (от 0 до 1). */
export type Candidate = {
  scientificName: string;
  commonName: string | null;
  family: string | null;
  score: number;
};

export type RecognitionAnswer = {
  status: "found" | "not_found";
  candidates: Candidate[];
};

// Адрес сервера и публичный ключ берём из файла .env (см. .env.example).
const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL;
const PUBLISHABLE_KEY = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

/** Подключено ли распознавание. Если нет — приложение честно об этом скажет. */
export function isRecognitionReady(): boolean {
  return Boolean(SUPABASE_URL && PUBLISHABLE_KEY);
}

/** Упаковываем фото для отправки. В телефоне и в браузере это делается по-разному. */
async function makeForm(photoUri: string): Promise<FormData> {
  const form = new FormData();
  if (Platform.OS === "web") {
    const blob = await (await fetch(photoUri)).blob();
    form.append("image", blob, "plant.jpg");
  } else {
    // В React Native файл передаётся так: путь, имя и тип.
    form.append("image", { uri: photoUri, name: "plant.jpg", type: "image/jpeg" } as unknown as Blob);
  }
  return form;
}

/** Отправляет фото на распознавание и возвращает варианты. */
export async function identifyPlant(photoUri: string): Promise<RecognitionAnswer> {
  if (!isRecognitionReady()) throw new Error("not-configured");

  const response = await fetch(`${SUPABASE_URL}/functions/v1/identify-plant`, {
    method: "POST",
    headers: { apikey: PUBLISHABLE_KEY as string },
    body: await makeForm(photoUri),
  });

  if (!response.ok) throw new Error(`server-${response.status}`);
  return (await response.json()) as RecognitionAnswer;
}
