import { Image } from "expo-image";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Button } from "@/components/Button";
import { InfoCard } from "@/components/InfoCard";
import { Screen } from "@/components/Screen";
import { Title } from "@/components/Title";
import { colors, radius, space } from "@/constants/theme";
import { t } from "@/i18n";
import { pickMedia, type PickedMedia, type PickMode } from "@/lib/pickMedia";

/**
 * 📷 Экран «Узнать растение».
 * Можно сфотографировать, снять видео или выбрать из галереи.
 * Само распознавание подключим позже — и честно об этом пишем.
 */
export default function ScanScreen() {
  // useState — «память» экрана: тут хранится выбранное фото или видео.
  const [media, setMedia] = useState<PickedMedia | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function choose(mode: PickMode) {
    setError(null);
    try {
      const picked = await pickMedia(mode);
      if (picked) setMedia(picked);
    } catch {
      setError(t.scan.noPermission);
    }
  }

  return (
    <Screen>
      <Title>{t.scan.title}</Title>
      <Text style={styles.text}>{t.scan.text}</Text>

      <Button title={`📸 ${t.scan.takePhoto}`} onPress={() => choose("photo")} />
      <Button title={`🎬 ${t.scan.recordVideo}`} onPress={() => choose("video")} />
      <Button title={`🖼️ ${t.scan.pickFromGallery}`} look="soft" onPress={() => choose("gallery")} />

      {error ? <Text style={styles.error}>{error}</Text> : null}

      {media ? (
        <View style={styles.preview}>
          {media.type === "photo" ? (
            <Image source={{ uri: media.uri }} style={styles.image} contentFit="cover" />
          ) : (
            <Text style={styles.video}>🎬 {t.scan.videoChosen}</Text>
          )}
          <InfoCard emoji="🛠️" title={t.scan.notReadyTitle} text={t.scan.notReadyText} />
        </View>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  text: { fontSize: 15, lineHeight: 22, color: colors.textSoft },
  error: { color: colors.warning, fontSize: 15 },
  preview: { gap: space.m },
  image: { width: "100%", aspectRatio: 1, borderRadius: radius.l },
  video: {
    fontSize: 18,
    fontWeight: "600",
    color: colors.greenDark,
    backgroundColor: colors.greenLight,
    borderRadius: radius.l,
    padding: space.l,
    textAlign: "center",
  },
});
