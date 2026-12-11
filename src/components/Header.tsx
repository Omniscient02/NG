import { router } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";
import { AppText } from "@/components/AppText";
import { Icon } from "@/components/Icon";
import { colors, fonts, space } from "@/constants/theme";
import { t } from "@/i18n";

/** 🍃 Шапка главной: логотип NatureGuard, «Казахстан» и кнопка профиля. */
export function Header() {
  return (
    <View style={styles.header}>
      <View style={styles.brand}>
        <View style={styles.logo}>
          <Icon name="leaf" size={22} color={colors.onAction} />
        </View>
        <AppText style={styles.name}>
          NatureGuard<AppText style={[styles.name, { color: colors.accent }]}>.</AppText>
        </AppText>
      </View>
      <View style={styles.right}>
        <Icon name="pin" size={15} color={colors.muted} />
        <AppText kind="muted" style={styles.country}>
          {t.brand.country}
        </AppText>
        <Pressable
          onPress={() => router.push("/profile")}
          style={styles.avatar}
          accessibilityRole="button"
          accessibilityLabel={t.tabs.profile}
        >
          <Icon name="user" size={19} color={colors.accent} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  brand: { flexDirection: "row", alignItems: "center", gap: 10 },
  logo: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: colors.action,
    alignItems: "center",
    justifyContent: "center",
  },
  name: { fontFamily: fonts.bodyBold, fontSize: 20, letterSpacing: -0.8, color: colors.ink },
  right: { flexDirection: "row", alignItems: "center", gap: 6 },
  country: { fontFamily: fonts.bodyMedium, marginRight: space.s },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.soft,
    alignItems: "center",
    justifyContent: "center",
  },
});
