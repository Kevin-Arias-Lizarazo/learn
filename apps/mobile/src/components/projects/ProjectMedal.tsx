import React from "react";
import { View } from "react-native";
import Svg, { Circle, Path } from "react-native-svg";
import { colors } from "../../theme";

/** Medal of a solved project; its name goes next to it. */
export function ProjectMedal({ size = 40 }: { size?: number }) {
  return (
    <View aria-hidden importantForAccessibility="no-hide-descendants" style={{ width: size, height: size }}>
      <Svg width={size} height={size} viewBox="0 0 48 48">
        <Path d="M14 2 L22 2 L28 20 L20 22 Z" fill={colors.primary} />
        <Path d="M34 2 L26 2 L20 20 L28 22 Z" fill={colors.primaryBright} />
        <Circle cx={24} cy={31} r={15} fill={colors.warning} />
        <Circle cx={24} cy={31} r={11.5} fill="none" stroke={colors.bg} strokeWidth={1.2} opacity={0.35} />
        <Path
          d="M24 22.5 L26.6 28 L32.6 28.7 L28.2 32.8 L29.3 38.7 L24 35.8 L18.7 38.7 L19.8 32.8 L15.4 28.7 L21.4 28 Z"
          fill={colors.bg}
        />
      </Svg>
    </View>
  );
}
