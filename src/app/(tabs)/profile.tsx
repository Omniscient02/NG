import { router } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";
import { AppText } from "@/components/AppText";
import { Icon, type IconName } from "@/components/Icon";
import { Panel } from "@/components/Panel";
import { Screen } from "@/components/Screen";
import { colors, radius, space } from "@/constants/theme";
import { t } from "@/i18n";
import { useFavorites } from "@/lib/favorites";

/** Строчка-ссылка в списке настроек. */
function Row({ label, icon, page }: { label: string; icon: IconName; page: string }) {
  return (
    <Pressable
      style={styles.row}
      onPress={() => router.push({ pathname: "/info/[page]", params: { page } })}
      accessibilityRole="button"
    >
      <View style={styles.rowIcon}>
        <Icon name={icon} size={19} color={colors.accent} />
      </View>
      <AppText kind="label" style={styles.rowLabel}>
        {label}
      </AppText>
      <Icon name="next" size={17} color={colors.muted} />
    </Pressable>
  );
}

/** 👤 Профиль: немного статистики и справочные страницы. */
export default function ProfileScreen() {
  const { favorites, recent } = useFavorites();

  return (
    <Screen eyebrow={t.profile.eyebrow} title={t.profile.title}>
      <Panel>
        <View style={styles.person}>
          <View style={styles.avatar}>
            <Icon name="user" size={32} color={colors.accent} />
          </View>
          <View style={styles.personText}>
            <AppText kind="section">{t.profile.name}</AppText>
            <AppText kind="muted">{t.profile.guest}</AppText>
          </View>
        </View>
        <View style={styles.stats}>
          {[
            [favorites.length, t.profile.saved],
            [recent.length, t.profile.viewed],
          ].map(([value, label]) => (
            <View key={label} style={styles.stat}>
              <AppText kind="section" style={{ color: colors.accent }}>
                {value}
              </AppText>
              <AppText kind="muted">{label}</AppText>
            </View>
          ))}
        </View>
      </Panel>

      <View style={styles.list}>
        <Row label={t.profile.about} icon="leaf" page="about" />
        <Row label={t.profile.privacy} icon="shield" page="privacy" />
        <Row label={t.profile.help} icon="info" page="help" />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  person: { flexDirection: "row", alignItems: "center", gap: space.m },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.soft,
    alignItems: "center",
    justifyContent: "center",
  },
  personText: { flex: 1, gap: 2 },
  stats: { flexDirection: "row", gap: space.s, marginTop: space.m },
  stat: { flex: 1, backgroundColor: colors.soft, borderRadius: radius.m, padding: space.m },
  list: {
    backgroundColor: colors.surface,
    borderRadius: radius.l,
    borderWidth: 1,
    borderColor: colors.line,
    overflow: "hidden",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: space.m,
    minHeight: 60,
    paddingHorizontal: space.m,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  rowIcon: {
    width: 36,
    height: 36,
    borderRadius: radius.s,
    backgroundColor: colors.soft,
    alignItems: "center",
    justifyContent: "center",
  },
  rowLabel: { flex: 1 },
});
