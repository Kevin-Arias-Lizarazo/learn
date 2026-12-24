import React, { type ReactNode } from "react";
import { StyleSheet, View } from "react-native";
import Svg from "react-native-svg";
import { colors } from "../../theme";

interface Props {
  label: string;
  children: ReactNode;
}

/** Shared SVG frame with an accessibility label describing the diagram. */
export function VisualFrame({ label, children }: Props) {
  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel={label}
      style={styles.frame}
    >
      <Svg width="100%" height={190} viewBox="0 0 320 190">
        {children}
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    width: "100%",
    height: 190,
    borderRadius: 18,
    backgroundColor: colors.bgGlow,
    borderWidth: 1,
    borderColor: colors.borderSoft,
    overflow: "hidden"
  }
});
