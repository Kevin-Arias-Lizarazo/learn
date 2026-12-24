import React, { useEffect, useState, type ReactNode } from "react";
import {
  StyleSheet,
  Text,
  type StyleProp,
  type TextStyle,
  type ViewStyle
} from "react-native";
import Svg, { Circle, Ellipse, Path, Rect } from "react-native-svg";
import Animated, {
  cancelAnimation,
  Easing,
  interpolate,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withSequence,
  withSpring,
  withTiming
} from "react-native-reanimated";
import { LONG_PAUSE_MS, type MascotMood } from "../../logic/mascot";
import { colors, motion, typography } from "../../theme";

const VIEW_W = 64;
const VIEW_H = 62;

interface Props {
  mood?: MascotMood;
  /** Width in px; height follows the 64x62 viewBox. */
  size?: number;
  /** No loops, floats or blinks: used while the learner reads a card. */
  still?: boolean;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
}

const MOOD_GLOW: Record<MascotMood, string> = {
  idle: colors.accent,
  thinking: colors.primaryBright,
  happy: colors.success,
  celebrating: colors.warning,
  encouraging: colors.planetC,
  sleeping: colors.starDim
};

/**
 * Original friendly robot drawn in SVG with the space palette. Moods change
 * with a smooth face crossfade, a soft spring and an antenna color; reduced
 * motion or `still` renders the static pose.
 */
export function RobotMascot({
  mood = "idle",
  size = 68,
  still = false,
  style,
  accessibilityLabel = "Orbit, el robot copiloto"
}: Props) {
  const reduced = useReducedMotion();
  const calm = reduced || still;
  const height = Math.round(size * (VIEW_H / VIEW_W));

  const float = useSharedValue(0);
  const pop = useSharedValue(1);
  const blink = useSharedValue(1);
  const fade = useSharedValue(1);
  const [faces, setFaces] = useState<{ previous: MascotMood; current: MascotMood }>({
    previous: mood,
    current: mood
  });
  const [dozing, setDozing] = useState(false);
  const activeMood: MascotMood = mood === "idle" && dozing ? "sleeping" : mood;

  useEffect(() => {
    if (mood !== "idle") {
      setDozing(false);
      return;
    }
    const timer = setTimeout(() => setDozing(true), LONG_PAUSE_MS);
    return () => clearTimeout(timer);
  }, [mood]);

  useEffect(() => {
    if (faces.current === activeMood) return;
    setFaces((prev) => ({ previous: prev.current, current: activeMood }));
  }, [activeMood, faces.current]);

  useEffect(() => {
    if (faces.previous === faces.current) {
      fade.value = 1;
      return;
    }
    cancelAnimation(fade);
    if (reduced) {
      fade.value = 1;
      return;
    }
    fade.value = 0;
    fade.value = withTiming(1, {
      duration: motion.duration.normal,
      easing: Easing.out(Easing.cubic)
    });
    return () => {
      cancelAnimation(fade);
    };
  }, [faces, reduced, fade]);

  useEffect(() => {
    cancelAnimation(float);
    if (calm) {
      float.value = 0;
      return;
    }
    const duration =
      activeMood === "celebrating"
        ? 620
        : activeMood === "sleeping"
          ? 3600
          : activeMood === "thinking"
            ? 2600
            : 2200;
    float.value = 0;
    float.value = withRepeat(
      withTiming(1, { duration, easing: Easing.inOut(Easing.sin) }),
      -1,
      true
    );
    return () => {
      cancelAnimation(float);
    };
  }, [calm, activeMood, float]);

  useEffect(() => {
    cancelAnimation(pop);
    if (
      calm ||
      activeMood === "idle" ||
      activeMood === "sleeping" ||
      activeMood === "thinking"
    ) {
      pop.value = withTiming(1, { duration: motion.duration.fast });
      return;
    }
    pop.value =
      activeMood === "celebrating"
        ? withSequence(
            withSpring(1.14, motion.spring.bouncy),
            withSpring(1, motion.spring.snappy)
          )
        : withSequence(
            withSpring(1.07, motion.spring.bouncy),
            withSpring(1, motion.spring.snappy)
          );
    return () => {
      cancelAnimation(pop);
    };
  }, [calm, activeMood, pop]);

  useEffect(() => {
    if (calm || activeMood === "sleeping") {
      cancelAnimation(blink);
      blink.value = 1;
      return;
    }
    const timer = setInterval(() => {
      cancelAnimation(blink);
      blink.value = withSequence(
        withTiming(0.14, { duration: 70, easing: Easing.in(Easing.quad) }),
        withTiming(1, { duration: 90, easing: Easing.out(Easing.quad) })
      );
    }, 2600);
    return () => {
      clearInterval(timer);
      cancelAnimation(blink);
    };
  }, [calm, activeMood, blink]);

  const bodyStyle = useAnimatedStyle(() => {
    const amplitude =
      activeMood === "celebrating"
        ? -6
        : activeMood === "sleeping"
          ? -2
          : activeMood === "thinking"
            ? -1.5
            : -2.5;
    return {
      transform: [
        { translateY: reduced || still ? 0 : interpolate(float.value, [0, 1], [0, amplitude]) },
        { scale: reduced || still ? 1 : pop.value }
      ]
    };
  });

  const previousFaceStyle = useAnimatedStyle(() => ({
    opacity: faces.previous === faces.current ? 0 : 1 - fade.value,
    transform: [{ scaleY: calm ? 1 : blink.value }]
  }));

  const currentFaceStyle = useAnimatedStyle(() => ({
    opacity: faces.previous === faces.current ? 1 : fade.value,
    transform: [{ scaleY: calm ? 1 : blink.value }]
  }));

  const zzzStyle = useAnimatedStyle(() => {
    if (calm) return { opacity: activeMood === "sleeping" ? 0.75 : 0 };
    const pulse = interpolate(float.value, [0, 1], [0, 1]);
    return {
      opacity: activeMood === "sleeping" ? 0.45 + pulse * 0.45 : 0,
      transform: [{ translateY: interpolate(pulse, [0, 1], [2, -4]) }]
    };
  });

  const glow = MOOD_GLOW[activeMood];

  return (
    <Animated.View
      accessible
      accessibilityRole="image"
      accessibilityLabel={accessibilityLabel}
      style={[{ width: size, height }, style, bodyStyle]}
    >
      <Svg width={size} height={height} viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}>
        {/* Antenna */}
        <Path
          d="M32 12 L32 6"
          stroke={colors.primaryBright}
          strokeWidth={2}
          strokeLinecap="round"
        />
        <Circle cx={32} cy={5} r={3.2} fill={glow} />
        {/* Ears */}
        <Rect x={7} y={22} width={7} height={12} rx={3.5} fill={colors.primaryDeep} />
        <Rect x={50} y={22} width={7} height={12} rx={3.5} fill={colors.primaryDeep} />
        {/* Head */}
        <Rect
          x={12}
          y={12}
          width={40}
          height={30}
          rx={14}
          fill={colors.surfaceRaised}
          stroke={colors.primaryBright}
          strokeWidth={2.4}
        />
        {/* Visor */}
        <Rect
          x={17}
          y={17}
          width={30}
          height={20}
          rx={9}
          fill={colors.bg}
          stroke={colors.border}
          strokeWidth={1.2}
        />
        {/* Body */}
        <Rect
          x={20}
          y={43}
          width={24}
          height={14}
          rx={7}
          fill={colors.primary}
          stroke={colors.primaryDeep}
          strokeWidth={1.6}
        />
        <Circle cx={32} cy={50} r={3.2} fill={glow} opacity={0.9} />
        {/* Arms by mood (never drooping in a sad pose) */}
        {activeMood === "celebrating" ? (
          <>
            <Path
              d="M17 45 L8 35"
              stroke={colors.primaryBright}
              strokeWidth={4}
              strokeLinecap="round"
            />
            <Path
              d="M47 45 L56 35"
              stroke={colors.primaryBright}
              strokeWidth={4}
              strokeLinecap="round"
            />
          </>
        ) : activeMood === "encouraging" ? (
          <>
            <Path
              d="M17 46 L10 52"
              stroke={colors.primaryBright}
              strokeWidth={4}
              strokeLinecap="round"
            />
            <Path
              d="M47 45 L56 39"
              stroke={colors.primaryBright}
              strokeWidth={4}
              strokeLinecap="round"
            />
          </>
        ) : activeMood === "sleeping" ? (
          <>
            <Path
              d="M18 48 L12 52"
              stroke={colors.primaryBright}
              strokeWidth={4}
              strokeLinecap="round"
            />
            <Path
              d="M46 48 L52 52"
              stroke={colors.primaryBright}
              strokeWidth={4}
              strokeLinecap="round"
            />
          </>
        ) : (
          <>
            <Path
              d="M17 46 L10 52"
              stroke={colors.primaryBright}
              strokeWidth={4}
              strokeLinecap="round"
            />
            <Path
              d="M47 46 L54 52"
              stroke={colors.primaryBright}
              strokeWidth={4}
              strokeLinecap="round"
            />
          </>
        )}
      </Svg>

      <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, previousFaceStyle]}>
        <Svg width="100%" height="100%" viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}>
          {expression(faces.previous)}
        </Svg>
      </Animated.View>
      <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, currentFaceStyle]}>
        <Svg width="100%" height="100%" viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}>
          {expression(faces.current)}
        </Svg>
      </Animated.View>

      {activeMood === "sleeping" ? (
        <Animated.Text pointerEvents="none" style={[styles.zzz, { fontSize: size * 0.22 }, zzzStyle]}>
          z z
        </Animated.Text>
      ) : null}
    </Animated.View>
  );
}

function expression(mood: MascotMood): ReactNode {
  switch (mood) {
    case "thinking":
      return (
        <>
          <Circle cx={25.5} cy={25} r={2.3} fill={colors.primaryBright} />
          <Circle cx={38.5} cy={25} r={2.3} fill={colors.primaryBright} />
          <Circle cx={34} cy={32} r={1.7} fill={colors.primaryBright} />
        </>
      );
    case "happy":
      return (
        <>
          <Path
            d="M21.5 27 Q25 22.8 28.5 27"
            stroke={colors.success}
            strokeWidth={2.2}
            strokeLinecap="round"
            fill="none"
          />
          <Path
            d="M35.5 27 Q39 22.8 42.5 27"
            stroke={colors.success}
            strokeWidth={2.2}
            strokeLinecap="round"
            fill="none"
          />
          <Path
            d="M26 31.5 Q32 37 38 31.5"
            stroke={colors.success}
            strokeWidth={2.2}
            strokeLinecap="round"
            fill="none"
          />
        </>
      );
    case "celebrating":
      return (
        <>
          <Path
            d="M21 27 Q25 21.8 29 27"
            stroke={colors.warning}
            strokeWidth={2.4}
            strokeLinecap="round"
            fill="none"
          />
          <Path
            d="M35 27 Q39 21.8 43 27"
            stroke={colors.warning}
            strokeWidth={2.4}
            strokeLinecap="round"
            fill="none"
          />
          <Ellipse cx={32} cy={33} rx={4.6} ry={3.4} fill={colors.warning} />
        </>
      );
    case "encouraging":
      return (
        <>
          <Circle cx={25} cy={26} r={2.5} fill={colors.planetC} />
          <Path
            d="M35.5 26.5 Q39 23.2 42.5 26.5"
            stroke={colors.planetC}
            strokeWidth={2.2}
            strokeLinecap="round"
            fill="none"
          />
          <Path
            d="M27.5 32 Q32 35.5 36.5 32"
            stroke={colors.planetC}
            strokeWidth={2.1}
            strokeLinecap="round"
            fill="none"
          />
        </>
      );
    case "sleeping":
      return (
        <>
          <Path
            d="M21.5 26 Q25 29.2 28.5 26"
            stroke={colors.starDim}
            strokeWidth={2}
            strokeLinecap="round"
            fill="none"
          />
          <Path
            d="M35.5 26 Q39 29.2 42.5 26"
            stroke={colors.starDim}
            strokeWidth={2}
            strokeLinecap="round"
            fill="none"
          />
          <Circle cx={32} cy={33} r={2} fill="none" stroke={colors.starDim} strokeWidth={1.6} />
        </>
      );
    case "idle":
    default:
      return (
        <>
          <Circle cx={25} cy={26} r={2.6} fill={colors.accent} />
          <Circle cx={39} cy={26} r={2.6} fill={colors.accent} />
          <Path
            d="M27 32 Q32 35.4 37 32"
            stroke={colors.accent}
            strokeWidth={2.1}
            strokeLinecap="round"
            fill="none"
          />
        </>
      );
  }
}

interface LineProps {
  children: string;
  style?: StyleProp<TextStyle>;
}

/** Short mascot line, readable on the dark cards and never over card text. */
export function MascotLine({ children, style }: LineProps) {
  return (
    <Text style={[styles.line, style]} accessibilityLiveRegion="polite">
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  zzz: {
    position: "absolute",
    top: 0,
    right: 0,
    ...typography.caption,
    color: colors.star,
    fontWeight: "800"
  },
  line: {
    ...typography.caption,
    color: colors.textSoft,
    flexShrink: 1
  }
});
