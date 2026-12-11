import { Lora_400Regular_Italic, Lora_500Medium, Lora_600SemiBold } from "@expo-google-fonts/lora";
import {
  NotoSans_400Regular,
  NotoSans_400Regular_Italic,
  NotoSans_500Medium,
  NotoSans_700Bold,
} from "@expo-google-fonts/noto-sans";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { colors, fonts } from "@/constants/theme";
import { FavoritesProvider } from "@/lib/favorites";

/**
 * 🏠 Самый главный «каркас» приложения.
 * Загружает шрифты, подключает избранное и раскладывает экраны:
 * нижние вкладки (папка (tabs)), страницу растения и справочные страницы.
 */
export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Lora_400Regular_Italic,
    Lora_500Medium,
    Lora_600SemiBold,
    NotoSans_400Regular,
    NotoSans_400Regular_Italic,
    NotoSans_500Medium,
    NotoSans_700Bold,
  });

  // Пока шрифты грузятся (доли секунды), ничего не показываем.
  if (!fontsLoaded) return null;

  return (
    <FavoritesProvider>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerTintColor: colors.accent,
          headerStyle: { backgroundColor: colors.paper },
          headerShadowVisible: false,
          headerTitleStyle: { fontFamily: fonts.bodyBold, color: colors.ink },
          headerBackTitle: "Назад",
          contentStyle: { backgroundColor: colors.paper },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="plant/[id]" options={{ title: "" }} />
        <Stack.Screen name="info/[page]" options={{ title: "" }} />
      </Stack>
    </FavoritesProvider>
  );
}
