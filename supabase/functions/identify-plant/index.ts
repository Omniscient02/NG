/**
 * ☁️ Серверная функция «Узнать растение».
 *
 * Работает не в телефоне, а на сервере Supabase. Зачем так:
 * секретный ключ Pl@ntNet хранится только здесь, и никто не сможет
 * достать его из приложения.
 *
 * Что делает:
 * 1. Получает от приложения одну фотографию.
 * 2. Проверяет, что это картинка JPEG или PNG и не слишком большая.
 * 3. Отправляет её в Pl@ntNet — сервис распознавания растений от ботаников.
 * 4. Возвращает приложению 3 самых вероятных варианта с процентом уверенности.
 */
import { withSupabase } from "npm:@supabase/server@1";

const PLANTNET_URL = "https://my-api.plantnet.org/v2/identify/all";
const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 МБ
const ALLOWED_TYPES = ["image/jpeg", "image/png"];

type PlantNetResult = {
  score: number;
  species: {
    scientificNameWithoutAuthor: string;
    commonNames?: string[];
    family?: { scientificNameWithoutAuthor?: string };
  };
};

function answer(body: unknown, status = 200) {
  return Response.json(body, { status });
}

export default {
  // withSupabase пускает только запросы с публичным ключом нашего приложения.
  fetch: withSupabase({ auth: "publishable" }, async (req) => {
    if (req.method !== "POST") return answer({ error: "method_not_allowed" }, 405);

    const apiKey = Deno.env.get("PLANTNET_API_KEY");
    if (!apiKey) return answer({ error: "not_configured" }, 500);

    // Достаём фото из запроса и проверяем его.
    let image: File | null = null;
    try {
      const form = await req.formData();
      const value = form.get("image");
      image = value instanceof File ? value : null;
    } catch {
      return answer({ error: "bad_request" }, 400);
    }
    if (!image) return answer({ error: "no_image" }, 400);
    if (!ALLOWED_TYPES.includes(image.type)) return answer({ error: "wrong_type" }, 415);
    if (image.size > MAX_IMAGE_BYTES) return answer({ error: "too_big" }, 413);

    // Спрашиваем Pl@ntNet. organs=auto — сервис сам поймёт, цветок это или лист.
    const plantnetForm = new FormData();
    plantnetForm.append("images", image, "plant.jpg");
    plantnetForm.append("organs", "auto");

    const url = `${PLANTNET_URL}?api-key=${encodeURIComponent(apiKey)}&lang=ru&nb-results=3`;
    let response: Response;
    try {
      response = await fetch(url, { method: "POST", body: plantnetForm });
    } catch {
      return answer({ error: "plantnet_unreachable" }, 502);
    }

    // 404 у Pl@ntNet значит «это не растение или вид не найден» — это нормальный ответ.
    if (response.status === 404) return answer({ status: "not_found", candidates: [] });
    if (!response.ok) return answer({ error: "plantnet_error" }, 502);

    const data = (await response.json()) as { results?: PlantNetResult[] };
    const candidates = (data.results ?? []).map((result) => ({
      scientificName: result.species.scientificNameWithoutAuthor,
      commonName: result.species.commonNames?.[0] ?? null,
      family: result.species.family?.scientificNameWithoutAuthor ?? null,
      score: result.score,
    }));

    return answer({ status: candidates.length > 0 ? "found" : "not_found", candidates });
  }),
};
