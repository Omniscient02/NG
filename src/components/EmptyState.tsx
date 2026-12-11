import { StyleSheet, View } from "react-native";
import { AppText } from "@/components/AppText";
import { Button } from "@/components/Button";
import { Icon, type IconName } from "@/components/Icon";
import { Panel } from "@/components/Panel";
import { colors, space } from "@/constants/theme";

type Props = {
  icon: IconName;
  title: string;
  text: string;
  /** Кнопка под текстом (необязательно). */
  action?: string;
  onAction?: () => void;
};

/** 🫙 Пустой экран или ошибка: круглая иконка, заголовок, пояснение и кнопка. */
export function EmptyState({ icon, title, text, action, onAction }: Props) {
  return (
    <Panel style={styles.panel}>
      <View style={styles.circle}>
        <Icon name={icon} size={28} color={colors.accent} />
      </View>
      <AppText kind="section" style={styles.center}>
        {title}
      </AppText>
      <AppText kind="muted" style={styles.center}>
        {text}
      </AppText>
      {action && onAction ? (
        <View style={styles.button}>
          <Button title={action} onPress={onAction} />
        </View>
      ) : null}
    </Panel>
  );
}

const styles = StyleSheet.create({
  panel: { alignItems: "center", paddingVertical: space.xl },
  circle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.soft,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: space.s,
  },
  center: { textAlign: "center" },
  button: { marginTop: space.s },
});
