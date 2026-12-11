import { StyleSheet, TextInput, View } from "react-native";
import { Icon } from "@/components/Icon";
import { colors, fonts, radius, space } from "@/constants/theme";

type Props = {
  value: string;
  onChange: (text: string) => void;
  placeholder: string;
  /** Что делать, когда нажали «Ввод» на клавиатуре. */
  onSubmit?: () => void;
};

/** 🔍 Поле поиска-«таблетка» с лупой. */
export function SearchField({ value, onChange, placeholder, onSubmit }: Props) {
  return (
    <View style={styles.field}>
      <Icon name="search" size={19} color={colors.muted} />
      <TextInput
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        placeholderTextColor={colors.muted}
        onSubmitEditing={onSubmit}
        returnKeyType="search"
        style={styles.input}
        accessibilityLabel={placeholder}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    flexDirection: "row",
    alignItems: "center",
    gap: space.s,
    minHeight: 46,
    paddingHorizontal: space.m,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.surface,
  },
  input: { flex: 1, fontFamily: fonts.body, fontSize: 14, color: colors.ink, paddingVertical: 10 },
});
