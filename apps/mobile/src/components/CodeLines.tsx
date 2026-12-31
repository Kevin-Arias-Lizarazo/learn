import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { CODE_CHAR_RATIO, codeFontSize, splitIndent } from "../logic/codeLayout";
import { colors, typography } from "../theme";

/** Program lines: they shrink to fit a phone and keep their indentation. */
export function CodeLines({ lines, color = colors.success }: { lines: string[]; color?: string }) {
  const [width, setWidth] = useState(0);
  const fontSize = codeFontSize(lines, width);
  return (
    <View onLayout={(event) => setWidth(event.nativeEvent.layout.width)}>
      {lines.map((line, index) => {
        const { indent, text } = splitIndent(line);
        return (
          <View key={index} style={{ paddingLeft: indent * fontSize * CODE_CHAR_RATIO }}>
            <Text style={[styles.line, { color, fontSize }]}>{text || " "}</Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  line: { ...typography.code, fontFamily: "monospace" }
});
