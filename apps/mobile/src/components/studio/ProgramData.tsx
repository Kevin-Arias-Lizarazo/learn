import React, { useContext, useRef } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";
import { MAX_DATA } from "../../studio/creations";
import { colors, radii, spacing, typography } from "../../theme";
import { WritingContext } from "../WritingScroll";

/** What a program without a window reads, one data for each line. */
export function ProgramData({ value, onChange }: { value: string; onChange: (data: string) => void }) {
  const writing = useContext(WritingContext);
  const box = useRef<React.ComponentRef<typeof View>>(null);
  const height = useRef(0);
  return (
    <View ref={box} collapsable={false} onLayout={({ nativeEvent }) => (height.current = nativeEvent.layout.height)} style={styles.box}>
      <Text style={styles.title}>Datos</Text>
      <TextInput
        value={value}
        onChangeText={onChange}
        maxLength={MAX_DATA}
        multiline
        numberOfLines={Math.min(8, Math.max(2, value.split("\n").length))}
        onFocus={() => box.current && writing?.follow({ editor: box.current, top: 0, height: height.current })}
        onBlur={() => writing?.follow(null)}
        autoCorrect={false}
        autoCapitalize="none"
        autoComplete="off"
        underlineColorAndroid="transparent"
        accessibilityLabel="Datos, uno por renglón"
        style={styles.input}
      />
      <Text style={styles.help}>Uno por renglón: cada LEER toma el siguiente.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { marginTop: spacing.md, gap: spacing.xs },
  title: { ...typography.bodyStrong, color: colors.text },
  input: {
    ...typography.code,
    fontFamily: "monospace",
    minHeight: 68,
    padding: spacing.md,
    textAlignVertical: "top",
    color: colors.text,
    backgroundColor: colors.surfaceRaised,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border
  },
  help: { ...typography.caption, color: colors.textDim }
});
