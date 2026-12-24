import React, { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import Svg, {
  Circle,
  Ellipse,
  Path,
  Polyline,
  Rect
} from "react-native-svg";
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedProps,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withSequence,
  withSpring,
  withTiming
} from "react-native-reanimated";
import type { TopicState } from "../../logic/section";
import { colors, motion } from "../../theme";
import { TopicIcon } from "./TopicIcon";

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

export const TOPIC_CIRCLE_SIZE = 72;
const VIEW = 80;
const RING_RADIUS = 35;
const CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

const PLANETS = [
  colors.planetA,
  colors.planetB,
  colors.planetC,
  colors.planetD,
  colors.planetE
] as const;

interface Props {
  topicId: string;
  title: string;
  state: TopicState;
  index: number;
  completed: number;
  total: number;
  /** Increment to play the unlock pop when a topic opens. */
  pulseKey?: number;
  size?: number;
}

const STATE_COLOR: Record<TopicState, string> = {
  locked: colors.textDim,
  available: colors.primaryBright,
  current: colors.accent,
  complete: colors.success
};

/** Planet circle with phase progress ring, SVG topic icon and state badge. */
export function TopicCircle({
  topicId,
  title,
  state,
  index,
  completed,
  total,
  pulseKey = 0,
  size = TOPIC_CIRCLE_SIZE
}: Props) {
  const reduced = useReducedMotion();
  const fraction = total > 0 ? Math.max(0, Math.min(1, completed / total)) : 0;
  const planetColor = PLANETS[Math.abs(index) % PLANETS.length]!;
  const stateColor = STATE_COLOR[state];

  const ring = useSharedValue(reduced ? fraction : 0);
  const breathe = useSharedValue(0);
  const pop = useSharedValue(1);

  useEffect(() => {
    cancelAnimation(ring);
    if (reduced) {
      ring.value = fraction;
      return;
    }
    ring.value = withTiming(fraction, {
      duration: motion.duration.ring,
      easing: Easing.out(Easing.cubic)
    });
    return () => {
      cancelAnimation(ring);
    };
  }, [fraction, reduced, ring]);

  useEffect(() => {
    cancelAnimation(breathe);
    if (state !== "current" || reduced) {
      breathe.value = 0;
      return;
    }
    breathe.value = 0;
    breathe.value = withRepeat(
      withTiming(1, {
        duration: motion.breathing.cycle,
        easing: Easing.inOut(Easing.quad)
      }),
      -1,
      true
    );
    return () => {
      cancelAnimation(breathe);
    };
  }, [state, reduced, breathe]);

  useEffect(() => {
    cancelAnimation(pop);
    if (pulseKey <= 0 || reduced) {
      pop.value = 1;
      return;
    }
    pop.value = withSequence(
      withSpring(1.2, motion.spring.bouncy),
      withSpring(1, motion.spring.snappy)
    );
    return () => {
      cancelAnimation(pop);
    };
  }, [pulseKey, reduced, pop]);

  const ringProps = useAnimatedProps(() => ({
    strokeDashoffset: CIRCUMFERENCE * (1 - Math.max(0, Math.min(1, ring.value)))
  }));

  const haloStyle = useAnimatedStyle(() => ({
    opacity:
      state === "current"
        ? 0.16 + breathe.value * 0.14
        : state === "available"
          ? 0.08
          : state === "complete"
            ? 0.07
            : 0,
    transform: [{ scale: state === "current" ? 0.94 + breathe.value * 0.1 : 1 }]
  }));

  const popStyle = useAnimatedStyle(() => ({
    transform: [{ scale: reduced ? 1 : pop.value }]
  }));

  const dimmed = state === "locked";
  const iconSize = Math.round(size * 0.42);

  return (
    <View style={[styles.root, { width: size, height: size }]}>
      <Animated.View
        pointerEvents="none"
        style={[
          styles.halo,
          {
            width: size + 22,
            height: size + 22,
            borderRadius: (size + 22) / 2,
            backgroundColor: stateColor
          },
          haloStyle
        ]}
      />
      <Animated.View style={[{ width: size, height: size }, popStyle]}>
        <Svg width={size} height={size} viewBox={`0 0 ${VIEW} ${VIEW}`}>
          <Circle
            cx={40}
            cy={40}
            r={29}
            fill={planetColor}
            opacity={dimmed ? 0.45 : 1}
          />
          <Circle
            cx={40}
            cy={40}
            r={29}
            fill={colors.bg}
            opacity={dimmed ? 0.35 : 0.04}
          />
          {/* Subtle planet surface variation per topic. */}
          {index % 3 === 0 ? (
            <Ellipse
              cx={40}
              cy={40}
              rx={27}
              ry={8}
              stroke={colors.text}
              strokeWidth={1.6}
              strokeOpacity={0.16}
              fill="none"
              transform="rotate(-18 40 40)"
            />
          ) : null}
          {index % 3 === 1 ? (
            <>
              <Circle cx={31} cy={31} r={8} fill={colors.text} opacity={0.16} />
              <Circle cx={51} cy={49} r={5} fill={colors.bg} opacity={0.14} />
            </>
          ) : null}
          {index % 3 === 2 ? (
            <>
              <Circle cx={34} cy={30} r={6} fill={colors.text} opacity={0.18} />
              <Circle cx={47} cy={52} r={3.5} fill={colors.bg} opacity={0.15} />
            </>
          ) : null}

          <Circle
            cx={40}
            cy={40}
            r={RING_RADIUS}
            stroke={colors.surfaceSoft}
            strokeWidth={4}
            fill="none"
          />
          <AnimatedCircle
            cx={40}
            cy={40}
            r={RING_RADIUS}
            stroke={stateColor}
            strokeWidth={4.6}
            strokeLinecap="round"
            fill="none"
            strokeDasharray={`${CIRCUMFERENCE} ${CIRCUMFERENCE}`}
            animatedProps={ringProps}
            transform="rotate(-90 40 40)"
          />
        </Svg>

        <View
          pointerEvents="none"
          style={[
            styles.iconWrap,
            {
              width: iconSize,
              height: iconSize,
              left: (size - iconSize) / 2,
              top: (size - iconSize) / 2
            }
          ]}
        >
          <TopicIcon
            topicId={topicId}
            title={title}
            size={iconSize}
            color={colors.textOnPrimary}
            opacity={dimmed ? 0.55 : 0.95}
          />
        </View>

        <View
          pointerEvents="none"
          style={[
            styles.badge,
            {
              borderColor: stateColor,
              backgroundColor: dimmed ? colors.surface : colors.bg
            }
          ]}
        >
          <StateBadge state={state} color={stateColor} />
        </View>
      </Animated.View>
    </View>
  );
}

function StateBadge({ state, color }: { state: TopicState; color: string }) {
  return (
    <Svg width={16} height={16} viewBox="0 0 24 24">
      {state === "locked" ? (
        <>
          <Rect
            x={6}
            y={11}
            width={12}
            height={9}
            rx={2}
            stroke={color}
            strokeWidth={2}
            fill="none"
          />
          <Path
            d="M9 11V8a3 3 0 0 1 6 0v3"
            stroke={color}
            strokeWidth={2}
            fill="none"
            strokeLinecap="round"
          />
        </>
      ) : null}
      {state === "complete" ? (
        <Polyline
          points="5,12.5 10,17.5 19,7"
          stroke={color}
          strokeWidth={2.6}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : null}
      {state === "current" ? (
        <Path
          d="M12 4l2.2 5.4L20 10l-4.4 3.4L17 19l-5-2.8L7 19l1.4-5.6L4 10l5.8-.6L12 4Z"
          fill={color}
        />
      ) : null}
      {state === "available" ? <Circle cx={12} cy={12} r={4.5} fill={color} /> : null}
    </Svg>
  );
}

const styles = StyleSheet.create({
  root: {
    alignItems: "center",
    justifyContent: "center",
    overflow: "visible"
  },
  halo: {
    position: "absolute",
    top: -11,
    left: -11
  },
  iconWrap: {
    position: "absolute",
    alignItems: "center",
    justifyContent: "center"
  },
  badge: {
    position: "absolute",
    right: -2,
    bottom: -2,
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center"
  }
});
