import { Stack, useLocalSearchParams } from "expo-router";
import { AppText } from "@/components/AppText";
import { Panel } from "@/components/Panel";
import { Screen } from "@/components/Screen";
import { t } from "@/i18n";

type Page = keyof typeof t.info;

/** ℹ️ Справочные страницы: «О приложении», «Конфиденциальность», «Помощь». */
export default function InfoScreen() {
  const { page } = useLocalSearchParams<{ page: string }>();
  const info = t.info[(page in t.info ? page : "about") as Page];

  return (
    <Screen eyebrow="NatureGuard" title={info.title} topInset={false}>
      <Stack.Screen options={{ title: "" }} />
      <Panel>
        <AppText kind="label">{info.lead}</AppText>
        <AppText kind="muted">{info.text}</AppText>
      </Panel>
    </Screen>
  );
}
