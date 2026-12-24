import React from "react";
import { StyleSheet, View } from "react-native";
import Svg, { Circle } from "react-native-svg";
import { colors } from "../../theme";

/** Deterministic static star positions: subtle, never moving while reading. */
const STARS = Array.from({ length: 46 }, (_, index) => ({
  x: (index * 73 + 19) % 320,
  y: (index * 137 + 41) % 640,
  r: index % 11 === 0 ? 1.7 : index % 5 === 0 ? 1.2 : 0.8,
  opacity: 0.22 + (index % 5) * 0.09,
  bright: index % 7 === 0
}));

/** Subtle starfield background; static so the screen stays still while reading (S7). */
export function Starfield() {
  return (
    <View
      pointerEvents="none"
      accessible={false}
      importantForAccessibility="no-hide-descendants"
      style={StyleSheet.absoluteFill}
    >
      <Svg width="100%" height="100%" viewBox="0 0 320 640" preserveAspectRatio="xMidYMid slice">
        <Circle cx="282" cy="118" r="48" fill={colors.primaryDeep} opacity={0.16} />
        <Circle cx="34" cy="512" r="66" fill={colors.accentDeep} opacity={0.11} />
        {STARS.map((star, index) => (
          <Circle
            key={index}
            cx={star.x}
            cy={star.y}
            r={star.r}
            fill={star.bright ? colors.primaryBright : colors.star}
            opacity={star.opacity}
          />
        ))}
      </Svg>
    </View>
  );
}
