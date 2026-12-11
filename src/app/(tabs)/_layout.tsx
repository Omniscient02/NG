import { Tabs } from "expo-router";
import { StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Icon, type IconName } from "@/components/Icon";
import { colors, fonts } from "@/constants/theme";
import { t } from "@/i18n";

/** Иконка вкладки. У выбранной вкладки — светло-зелёная «таблетка» сзади, как в макете. */
function TabIcon({ name, focused }: { name: IconName; focused: boolean }) {
  return (
    <View style={[styles.pill, focused && styles.pillActive]}>
      <Icon name={name} size={20} color={focused ? colors.accent : colors.muted} />
    </View>
  );
}

/**
 * 📱 Нижнее меню из пяти вкладок.
 * Каждая вкладка — это файл в этой же папке: index, identify, catalog, favorites, profile.
 */
export default function TabsLayout() {
  // Учитываем «полоску» внизу у iPhone, чтобы меню не залезало под неё.
  const insets = useSafeAreaInsets();
  const tab = (title: string, icon: IconName) => ({
    title,
    tabBarIcon: ({ focused }: { focused: boolean }) => <TabIcon name={icon} focused={focused} />,
  });

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.muted,
        tabBarLabelStyle: { fontFamily: fonts.bodyMedium, fontSize: 12 },
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.line,
          height: 66 + insets.bottom,
          paddingTop: 6,
          paddingBottom: insets.bottom + 6,
        },
      }}
    >
      <Tabs.Screen name="index" options={tab(t.tabs.home, "home")} />
      <Tabs.Screen name="identify" options={tab(t.tabs.identify, "scan")} />
      <Tabs.Screen name="catalog" options={tab(t.tabs.catalog, "book")} />
      <Tabs.Screen name="favorites" options={tab(t.tabs.favorites, "heart")} />
      <Tabs.Screen name="profile" options={tab(t.tabs.profile, "user")} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  pill: { width: 48, height: 28, borderRadius: 14, alignItems: "center", justifyContent: "center" },
  pillActive: { backgroundColor: colors.soft },
});
