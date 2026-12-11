import { CameraView, useCameraPermissions } from "expo-camera";
import { useIsFocused } from "expo-router";
import { useRef, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button } from "@/components/Button";
import { InfoCard } from "@/components/InfoCard";
import { ResultCard } from "@/components/ResultCard";
import { colors, radius, space } from "@/constants/theme";
import { useLiveRecognition } from "@/hooks/useLiveRecognition";
import { t } from "@/i18n";
import { pickPhotoFromGallery } from "@/lib/pickMedia";

/**
 * 📷 Экран «Узнать растение».
 * Камера включается сразу. Раз в 3 секунды приложение само делает снимок
 * и спрашивает ИИ, что за растение. Как узнало — показывает плашку с ответом.
 */
export default function ScanScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const camera = useRef<CameraView>(null);
  // Камера работает, только пока эта вкладка открыта, — бережём батарейку.
  const isOpen = useIsFocused();
  const cameraOn = isOpen && Boolean(permission?.granted);

  const { phase, best, busy, restart, checkPhoto } = useLiveRecognition(camera, cameraOn);
  const [galleryError, setGalleryError] = useState<string | null>(null);

  async function chooseFromGallery() {
    setGalleryError(null);
    try {
      const uri = await pickPhotoFromGallery();
      if (uri) await checkPhoto(uri);
    } catch {
      setGalleryError(t.scan.noPermission);
    }
  }

  // Ещё не знаем, есть ли разрешение на камеру.
  if (!permission) {
    return <View style={styles.page} />;
  }

  // Разрешения нет — просим его.
  if (!permission.granted) {
    return (
      <SafeAreaView style={[styles.page, styles.padded]}>
        <InfoCard emoji="📷" title={t.scan.allowTitle} text={t.scan.allowText}>
          <Button title={t.scan.allowButton} onPress={requestPermission} />
        </InfoCard>
      </SafeAreaView>
    );
  }

  return (
    <View style={styles.page}>
      {cameraOn ? <CameraView ref={camera} style={StyleSheet.absoluteFill} facing="back" /> : null}

      <SafeAreaView style={styles.overlay} edges={["top"]}>
        {/* Подсказка сверху */}
        <View style={styles.hint}>
          {busy ? <ActivityIndicator color={colors.white} /> : null}
          <Text style={styles.hintText}>
            {phase === "found" ? t.scan.done : busy ? t.scan.checking : t.scan.hint}
          </Text>
        </View>

        {/* Плашка снизу: что получилось */}
        <View style={styles.bottom}>
          {phase === "off" ? (
            <InfoCard emoji="🛠️" title={t.scan.notReadyTitle} text={t.scan.notReadyText} />
          ) : null}

          {phase === "found" && best ? (
            <>
              <ResultCard candidate={best} sure />
              <Button title={t.scan.tryAgain} look="soft" onPress={restart} />
            </>
          ) : null}

          {phase === "looking" && best ? (
            <>
              <ResultCard candidate={best} sure={false} />
              <Text style={styles.status}>{t.scan.keepLooking}</Text>
            </>
          ) : null}

          {phase === "gave_up" ? (
            <>
              {best ? <ResultCard candidate={best} sure={false} /> : null}
              <InfoCard emoji="🤔" title={t.scan.gaveUpTitle} text={t.scan.gaveUpText}>
                <Button title={t.scan.tryAgain} onPress={restart} />
              </InfoCard>
            </>
          ) : null}

          {phase === "error" ? (
            <InfoCard emoji="📡" title={t.scan.errorTitle} text={t.scan.errorText}>
              <Button title={t.scan.tryAgain} onPress={restart} />
            </InfoCard>
          ) : null}

          {galleryError ? <Text style={styles.status}>{galleryError}</Text> : null}
          <Button title={`🖼️ ${t.scan.fromGallery}`} look="soft" onPress={chooseFromGallery} />
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.greenDark },
  padded: { padding: space.l, justifyContent: "center", backgroundColor: colors.background },
  overlay: { flex: 1, justifyContent: "space-between", padding: space.m },
  hint: {
    flexDirection: "row",
    alignSelf: "center",
    alignItems: "center",
    gap: space.s,
    backgroundColor: "rgba(0,0,0,0.45)",
    paddingVertical: space.s,
    paddingHorizontal: space.m,
    borderRadius: radius.l,
  },
  hintText: { color: colors.white, fontSize: 15, fontWeight: "600" },
  bottom: { gap: space.s },
  status: {
    color: colors.white,
    textAlign: "center",
    fontSize: 14,
    backgroundColor: "rgba(0,0,0,0.45)",
    borderRadius: radius.m,
    padding: space.s,
  },
});
