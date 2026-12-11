import { CameraView, useCameraPermissions } from "expo-camera";
import { useIsFocused } from "expo-router";
import { useRef, useState } from "react";
import { ActivityIndicator, Pressable, StyleSheet, View } from "react-native";
import Svg, { Path } from "react-native-svg";
import { AppText } from "@/components/AppText";
import { Button } from "@/components/Button";
import { EmptyState } from "@/components/EmptyState";
import { Icon } from "@/components/Icon";
import { MatchCard } from "@/components/MatchCard";
import { Screen } from "@/components/Screen";
import { colors, fonts, radius, space } from "@/constants/theme";
import { useLiveRecognition } from "@/hooks/useLiveRecognition";
import { t } from "@/i18n";
import { pickPhotoFromGallery } from "@/lib/pickMedia";

/** Уголки рамки видоискателя поверх камеры. */
function Corners() {
  return (
    <Svg viewBox="0 0 240 170" style={styles.corners} fill="none" pointerEvents="none">
      <Path d="M28 3H3v25m209-25h25v25M3 142v25h25m209-25v25h-25" stroke="#F5FFF1" strokeWidth={2} />
    </Svg>
  );
}

/**
 * 📷 Экран «Узнать растение».
 * Камера включается сразу. Раз в 3 секунды приложение само делает снимок
 * и спрашивает ИИ, что за растение. Можно и нажать кнопку, и выбрать фото из галереи.
 */
export default function IdentifyScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const camera = useRef<CameraView>(null);
  // Камера работает, только пока эта вкладка открыта, — бережём батарейку.
  const isOpen = useIsFocused();
  const cameraOn = isOpen && Boolean(permission?.granted);
  const [torch, setTorch] = useState(false);
  const [galleryError, setGalleryError] = useState<string | null>(null);

  const { phase, candidates, busy, restart, checkPhoto, snapNow } = useLiveRecognition(camera, cameraOn);

  async function chooseFromGallery() {
    setGalleryError(null);
    try {
      const uri = await pickPhotoFromGallery();
      if (uri) await checkPhoto(uri);
    } catch {
      setGalleryError(t.identify.noPermission);
    }
  }

  const status = phase === "found" ? t.identify.done : busy ? t.identify.checking : t.identify.hint;

  return (
    <Screen eyebrow={t.identify.eyebrow} title={t.identify.title} description={t.identify.description}>
      {/* Окно камеры */}
      <View style={styles.viewer}>
        {cameraOn ? (
          <CameraView ref={camera} style={StyleSheet.absoluteFill} facing="back" enableTorch={torch} />
        ) : null}
        <Corners />

        {permission && !permission.granted ? (
          <View style={styles.ask}>
            <AppText kind="label" style={styles.askText}>
              {t.identify.allowText}
            </AppText>
            <Button title={t.identify.allowButton} look="light" onPress={requestPermission} />
          </View>
        ) : null}

        {cameraOn ? (
          <>
            <Pressable
              onPress={() => setTorch((on) => !on)}
              style={[styles.flash, torch && styles.flashOn]}
              accessibilityRole="button"
              accessibilityLabel={t.identify.flash}
              accessibilityState={{ selected: torch }}
            >
              <Icon name="flash" size={19} color={torch ? colors.forest : colors.cream} filled={torch} />
            </Pressable>
            <View style={styles.status}>
              {busy ? <ActivityIndicator size="small" color={colors.cream} /> : null}
              <AppText style={styles.statusText}>{status}</AppText>
            </View>
          </>
        ) : null}
      </View>

      {/* Кнопки: галерея и большой круглый «снимок» */}
      <View style={styles.controls}>
        <Button title={t.identify.gallery} icon="image" look="light" onPress={chooseFromGallery} />
        <Pressable
          onPress={snapNow}
          disabled={!cameraOn || phase === "off"}
          style={({ pressed }) => [styles.shutter, pressed && { opacity: 0.8 }]}
          accessibilityRole="button"
          accessibilityLabel={t.identify.capture}
        >
          <View style={styles.shutterInner}>
            <Icon name="camera" size={23} color={colors.onAction} />
          </View>
        </Pressable>
      </View>
      {galleryError ? <AppText kind="muted">{galleryError}</AppText> : null}

      {/* Что получилось */}
      {phase === "off" ? (
        <EmptyState icon="info" title={t.identify.notReadyTitle} text={t.identify.notReadyText} />
      ) : null}

      {phase === "error" ? (
        <EmptyState
          icon="wifi"
          title={t.identify.errorTitle}
          text={t.identify.errorText}
          action={t.identify.tryAgain}
          onAction={restart}
        />
      ) : null}

      {phase === "gave_up" && candidates.length === 0 ? (
        <EmptyState
          icon="leaf"
          title={t.identify.gaveUpTitle}
          text={t.identify.gaveUpText}
          action={t.identify.tryAgain}
          onAction={restart}
        />
      ) : null}

      {candidates.length > 0 && phase !== "error" ? (
        <View style={styles.results}>
          <AppText kind="eyebrow">{t.identify.resultsEyebrow}</AppText>
          <AppText kind="section">{phase === "found" ? t.identify.likely : t.identify.several}</AppText>
          {(phase === "found" ? candidates.slice(0, 1) : candidates).map((candidate) => (
            <MatchCard key={candidate.scientificName} candidate={candidate} />
          ))}
          {phase === "looking" ? <AppText kind="muted">{t.identify.keepLooking}</AppText> : null}
          {phase === "gave_up" ? (
            <AppText kind="muted">
              {t.identify.gaveUpTitle}. {t.identify.gaveUpText}
            </AppText>
          ) : null}
          <View style={styles.note}>
            <Icon name="info" size={19} color={colors.muted} />
            <AppText kind="muted" style={styles.noteText}>
              {t.identify.disclaimer}
            </AppText>
          </View>
          {phase !== "looking" ? <Button title={t.identify.tryAgain} look="light" onPress={restart} /> : null}
        </View>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  viewer: {
    height: 360,
    borderRadius: radius.l,
    overflow: "hidden",
    backgroundColor: colors.forest,
    alignItems: "center",
    justifyContent: "center",
  },
  corners: { position: "absolute", width: "70%", height: "62%" },
  ask: { alignItems: "center", gap: space.m, paddingHorizontal: space.xl },
  askText: { color: colors.cream, textAlign: "center" },
  flash: {
    position: "absolute",
    top: 12,
    right: 12,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#15291F",
    alignItems: "center",
    justifyContent: "center",
  },
  flashOn: { backgroundColor: colors.cream },
  status: {
    position: "absolute",
    bottom: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: space.s,
    backgroundColor: "rgba(20,41,31,0.8)",
    borderRadius: radius.pill,
    paddingHorizontal: space.m,
    paddingVertical: 7,
  },
  statusText: { fontFamily: fonts.bodyBold, fontSize: 13, color: colors.cream },
  controls: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: space.l },
  shutter: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 2,
    borderColor: colors.accent,
    padding: 4,
  },
  shutterInner: {
    flex: 1,
    borderRadius: 28,
    backgroundColor: colors.action,
    alignItems: "center",
    justifyContent: "center",
  },
  results: { gap: space.m },
  note: { flexDirection: "row", gap: space.s, backgroundColor: colors.soft, borderRadius: radius.m, padding: space.m },
  noteText: { flex: 1 },
});
