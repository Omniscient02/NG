import type { CameraView } from "expo-camera";
import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { identifyPlant, isRecognitionReady, type Candidate } from "@/services/recognition";

/** Раз в сколько миллисекунд делаем снимок (3000 = 3 секунды). */
const SNAP_EVERY_MS = 3000;
/** С какой уверенности считаем, что растение узнали (0.5 = 50%). */
export const CONFIDENT_SCORE = 0.5;
/** Сколько попыток делаем, прежде чем сдаться и не тратить лимит запросов. */
const MAX_TRIES = 8;

/**
 * Что сейчас происходит:
 * - off — распознавание не подключено
 * - looking — смотрим в камеру и ждём следующего снимка
 * - found — узнали растение
 * - gave_up — много попыток, но так и не уверены
 * - error — нет интернета или сервер не ответил
 */
export type Phase = "off" | "looking" | "found" | "gave_up" | "error";

/**
 * 🔁 «Живое» распознавание: пока экран открыт, раз в 3 секунды
 * тихо делает снимок и отправляет его на распознавание.
 * Останавливается, как только узнало растение.
 */
export function useLiveRecognition(camera: RefObject<CameraView | null>, active: boolean) {
  const [phase, setPhase] = useState<Phase>(isRecognitionReady() ? "looking" : "off");
  // Варианты из самой удачной попытки: первый — самый вероятный.
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [busy, setBusy] = useState(false); // отправляем снимок прямо сейчас
  const [tick, setTick] = useState(0); // счётчик снимков, чтобы таймер запускался снова
  const tries = useRef(0);

  /** Начать заново: например, навели камеру на другое растение. */
  const restart = useCallback(() => {
    if (!isRecognitionReady()) return;
    tries.current = 0;
    setCandidates([]);
    setPhase("looking");
  }, []);

  /** Проверить одно фото (с камеры или из галереи). */
  const checkPhoto = useCallback(async (uri: string) => {
    if (!isRecognitionReady()) return;
    setBusy(true);
    try {
      const result = await identifyPlant(uri);
      const top = result.candidates[0];
      tries.current += 1;

      if (top && top.score >= CONFIDENT_SCORE) {
        setCandidates(result.candidates);
        setPhase("found");
      } else {
        // Не уверены: оставляем самую удачную попытку.
        setCandidates((old) => (top && (!old[0] || top.score > old[0].score) ? result.candidates : old));
        setPhase(tries.current >= MAX_TRIES ? "gave_up" : "looking");
      }
    } catch {
      setPhase("error");
    } finally {
      setBusy(false);
    }
  }, []);

  /** Сделать снимок прямо сейчас (кнопка «Сделать снимок»). */
  const snapNow = useCallback(async () => {
    if (busy) return;
    const photo = await camera.current
      ?.takePictureAsync({ quality: 0.5, shutterSound: false })
      .catch(() => null);
    if (photo?.uri) await checkPhoto(photo.uri);
  }, [busy, camera, checkPhoto]);

  // Таймер: если экран открыт и мы «смотрим», через 3 секунды делаем снимок.
  useEffect(() => {
    if (!active || phase !== "looking" || busy) return;

    const timer = setTimeout(async () => {
      await snapNow();
      setTick((n) => n + 1); // даже если снимок не получился — попробуем снова
    }, SNAP_EVERY_MS);

    return () => clearTimeout(timer);
  }, [active, phase, busy, tick, snapNow]);

  return { phase, candidates, busy, restart, checkPhoto, snapNow };
}
