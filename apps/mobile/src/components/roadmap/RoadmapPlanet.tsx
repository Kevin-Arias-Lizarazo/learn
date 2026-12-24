import React, { useEffect } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Svg, { Circle, Path, Polyline, Rect } from "react-native-svg";
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedProps,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withSpring,
  withTiming
} from "react-native-reanimated";
import type { RoadmapLayoutNode } from "../../logic/roadmap";
import type { RoadmapNodeState } from "../../logic/roadmap";
import { circleCircumference, dashArray } from "../../visuals/geometry";
import { colors, motion, spacing, typography } from "../../theme";
import { ParticleBurst } from "../kit/ParticleBurst";

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

const PLANETS = [
  colors.planetA,
  colors.planetB,
  colors.planetC,
  colors.planetD,
  colors.planetE
] as const;

const STATE_COLOR: Record<RoadmapNodeState, string> = {
  complete: colors.success,
  in_progress: colors.accent,
  available: colors.primaryBright,
  locked: colors.textDim,
  planned: colors.warning
};

function hashId(id: string): number {
  let hash = 0;
  for (let index = 0; index < id.length; index += 1) {
    hash = (hash * 31 + id.charCodeAt(index)) >>> 0;
  }
  return hash;
}

function stateLine(node: RoadmapLayoutNode): string {
  switch (node.state) {
    case "complete":
      return "Completada · 100%";
    case "in_progress":
      return `Estás acá · ${node.percent}%`;
    case "available":
      return "Disponible";
    case "locked":
      return "Bloqueada";
    case "planned":
      return "Próximamente";
  }
}

interface Props {
  node: RoadmapLayoutNode;
  label: string;
  onPress: () => void;
  animateIntro: boolean;
  appearDelay: number;
  unlockKey: number;
  reduced: boolean;
}

/** One roadmap planet: ring, state icon, state text, breathing and unlock scene. */
export function RoadmapPlanet({
  node,
  label,
  onPress,
  animateIntro,
  appearDelay,
  unlockKey,
  reduced
}: Props) {
  const size = node.radius * 2;
  const ringRadius = Math.max(4, node.radius - 3);
  const bodyRadius = Math.max(4, node.radius - 6.5);
  const circumference = circleCircumference(ringRadius);
  const fraction =
    node.state === "complete"
      ? 1
      : node.state === "in_progress"
        ? Math.max(0, Math.min(1, node.percent / 100))
        : 0;
  const stateColor = STATE_COLOR[node.state];
  const planetColor = PLANETS[hashId(node.id) % PLANETS.length]!;
  const dimmed = node.state === "locked" || node.state === "planned";

  const appear = useSharedValue(reduced || !animateIntro ? 1 : 0);
  const ring = useSharedValue(reduced || !animateIntro ? fraction : 0);
  const breathe = useSharedValue(0);
  const unlockScale = useSharedValue(1);
  const lockBreak = useSharedValue(0);

  useEffect(() => {
    cancelAnimation(appear);
    if (reduced || !animateIntro) {
      appear.value = 1;
      return;
    }
    appear.value = 0;
    appear.value = withDelay(
      appearDelay,
      withTiming(1, { duration: 300, easing: Easing.out(Easing.cubic) })
    );
    return () => {
      cancelAnimation(appear);
    };
  }, [animateIntro, appearDelay, reduced, appear]);

  useEffect(() => {
    cancelAnimation(ring);
    if (reduced || !animateIntro) {
      ring.value = fraction;
      return;
    }
    ring.value = withDelay(
      Math.max(0, appearDelay + 80),
      withTiming(fraction, {
        duration: motion.duration.ring,
        easing: Easing.out(Easing.cubic)
      })
    );
    return () => {
      cancelAnimation(ring);
    };
  }, [animateIntro, appearDelay, fraction, reduced, ring]);

  useEffect(() => {
    cancelAnimation(breathe);
    if (node.state !== "in_progress" || reduced) {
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
  }, [node.state, reduced, breathe]);

  useEffect(() => {
    cancelAnimation(unlockScale);
    cancelAnimation(lockBreak);
    if (unlockKey <= 0 || reduced) {
      unlockScale.value = 1;
      lockBreak.value = 0;
      return;
    }
    unlockScale.value = 0.62;
    unlockScale.value = withSequence(
      withSpring(1.14, motion.spring.bouncy),
      withSpring(1, motion.spring.snappy)
    );
    lockBreak.value = 0;
    lockBreak.value = withTiming(1, {
      duration: 720,
      easing: Easing.out(Easing.quad)
    });
    return () => {
      cancelAnimation(unlockScale);
      cancelAnimation(lockBreak);
    };
  }, [unlockKey, reduced, unlockScale, lockBreak]);

  const ringProps = useAnimatedProps(() => ({
    strokeDashoffset: circumference * (1 - Math.max(0, Math.min(1, ring.value)))
  }));

  const planetStyle = useAnimatedStyle(() => ({
    opacity: appear.value,
    transform: [
      {
        translateY: reduced ? 0 : (1 - appear.value) * 10
      },
      {
        scale:
          (0.88 + appear.value * 0.12) *
          unlockScale.value *
          (node.state === "in_progress" && !reduced ? 1 + breathe.value * 0.05 : 1)
      }
    ]
  }));

  const haloStyle = useAnimatedStyle(() => {
    const base =
      node.state === "in_progress"
        ? 0.16 + breathe.value * 0.18
        : node.state === "complete"
          ? 0.18
          : node.state === "available"
            ? 0.09
            : 0;
    return {
      opacity: base,
      transform: [
        {
          scale:
            node.state === "in_progress" && !reduced
              ? 0.94 + breathe.value * 0.12
              : 1
        }
      ]
    };
  });

  const lockStyle = useAnimatedStyle(() => ({
    opacity:
      lockBreak.value < 0.25
        ? 1
        : Math.max(0, 1 - (lockBreak.value - 0.25) / 0.75),
    transform: [
      { scale: 1 + lockBreak.value * 0.55 },
      { rotate: `${lockBreak.value * -22}deg` }
    ]
  }));

  return (
    <Pressable
      onPress={onPress}
      focusable
      tabIndex={0}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint="Abrí la ficha de la sección"
      accessibilityState={{ selected: node.state === "in_progress" }}
      style={({ pressed }) => [
        styles.hit,
        {
          left: node.cell.x,
          top: node.cell.y,
          width: node.cell.width,
          height: node.cell.height
        },
        pressed && styles.hitPressed
      ]}
    >
      <Animated.View
        style={[
          styles.planetWrap,
          { width: size, height: size },
          planetStyle
        ]}
      >
        <Animated.View
          pointerEvents="none"
          style={[
            styles.halo,
            {
              left: -7,
              top: -7,
              width: size + 14,
              height: size + 14,
              borderRadius: node.radius + 7,
              backgroundColor: stateColor
            },
            haloStyle
          ]}
        />
        <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          {node.state === "planned" ? (
            <Circle
              cx={node.radius}
              cy={node.radius}
              r={ringRadius}
              stroke={stateColor}
              strokeWidth={2.4}
              strokeDasharray="3 5"
              fill="none"
              opacity={0.8}
            />
          ) : (
            <Circle
              cx={node.radius}
              cy={node.radius}
              r={ringRadius}
              stroke={colors.surfaceSoft}
              strokeWidth={3.2}
              fill="none"
            />
          )}
          {node.state !== "planned" ? (
            <AnimatedCircle
              cx={node.radius}
              cy={node.radius}
              r={ringRadius}
              stroke={stateColor}
              strokeWidth={3.6}
              strokeLinecap="round"
              fill="none"
              strokeDasharray={dashArray(circumference)}
              animatedProps={ringProps}
              transform={`rotate(-90 ${node.radius} ${node.radius})`}
            />
          ) : null}
          <Circle
            cx={node.radius}
            cy={node.radius}
            r={bodyRadius}
            fill={planetColor}
            opacity={node.state === "locked" ? 0.4 : node.state === "planned" ? 0.55 : 1}
          />
          <Circle
            cx={node.radius}
            cy={node.radius}
            r={bodyRadius}
            fill={colors.bg}
            opacity={dimmed ? 0.3 : 0.04}
          />
          {hashId(node.id) % 3 === 0 ? (
            <Circle
              cx={node.radius - bodyRadius * 0.32}
              cy={node.radius - bodyRadius * 0.34}
              r={bodyRadius * 0.28}
              fill={colors.text}
              opacity={0.18}
            />
          ) : null}
          {hashId(node.id) % 3 === 1 ? (
            <Circle
              cx={node.radius + bodyRadius * 0.26}
              cy={node.radius + bodyRadius * 0.24}
              r={bodyRadius * 0.2}
              fill={colors.bg}
              opacity={0.18}
            />
          ) : null}
          {hashId(node.id) % 3 === 2 ? (
            <Circle
              cx={node.radius + bodyRadius * 0.18}
              cy={node.radius - bodyRadius * 0.22}
              r={bodyRadius * 0.16}
              fill={colors.text}
              opacity={0.2}
            />
          ) : null}
        </Svg>

        <View
          pointerEvents="none"
          style={[
            styles.badge,
            {
              borderColor: stateColor,
              backgroundColor: colors.bg
            }
          ]}
        >
          <StateIcon state={node.state} color={stateColor} />
        </View>

        {unlockKey > 0 && !reduced ? (
          <>
            <ParticleBurst
              burstKey={unlockKey}
              count={14}
              style={styles.burst}
            />
            <Animated.View
              pointerEvents="none"
              style={[
                styles.lockBreak,
                {
                  left: node.radius - 14,
                  top: node.radius - 14
                },
                lockStyle
              ]}
            >
              <Svg width={28} height={28} viewBox="0 0 24 24">
                <Rect
                  x={6}
                  y={11}
                  width={12}
                  height={9}
                  rx={2}
                  stroke={colors.warning}
                  strokeWidth={2}
                  fill={colors.bg}
                />
                <Path
                  d="M9 11V8a3 3 0 0 1 6 0v3"
                  stroke={colors.warning}
                  strokeWidth={2}
                  fill="none"
                  strokeLinecap="round"
                />
              </Svg>
            </Animated.View>
          </>
        ) : null}
      </Animated.View>

      <View
        style={[
          styles.labelBox,
          {
            width: node.label.width,
            marginTop: spacing.xs + 2
          }
        ]}
      >
        <Text
          style={[
            styles.title,
            {
              fontSize: node.fontSize,
              lineHeight: node.lineHeight,
              color:
                node.state === "locked"
                  ? colors.textDim
                  : node.state === "planned"
                    ? colors.textSoft
                    : colors.text
            }
          ]}
        >
          {node.title}
        </Text>
        <Text
          style={[
            styles.stateText,
            {
              fontSize: Math.max(10, node.fontSize - 1),
              lineHeight: node.lineHeight,
              color: stateColor
            }
          ]}
        >
          {stateLine(node)}
        </Text>
      </View>
    </Pressable>
  );
}

function StateIcon({
  state,
  color
}: {
  state: RoadmapNodeState;
  color: string;
}) {
  return (
    <Svg width={15} height={15} viewBox="0 0 24 24">
      {state === "complete" ? (
        <Polyline
          points="5,12.5 10,17.5 19,7"
          stroke={color}
          strokeWidth={2.8}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : null}
      {state === "in_progress" ? (
        <Path
          d="M12 3.8l2.3 5.6 6 .5-4.6 3.9 1.4 5.9L12 16.6 6.9 19.7l1.4-5.9L3.7 9.9l6-.5L12 3.8Z"
          fill={color}
        />
      ) : null}
      {state === "available" ? (
        <Path d="M9 6.8l8 5.2-8 5.2V6.8Z" fill={color} />
      ) : null}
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
      {state === "planned" ? (
        <>
          <Circle cx={12} cy={12} r={8} stroke={color} strokeWidth={2} fill="none" />
          <Path
            d="M12 7.5V12l3 2"
            stroke={color}
            strokeWidth={2}
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      ) : null}
    </Svg>
  );
}

const styles = StyleSheet.create({
  hit: {
    position: "absolute",
    alignItems: "center",
    justifyContent: "flex-start"
  },
  hitPressed: {
    opacity: 0.85
  },
  planetWrap: {
    alignItems: "center",
    justifyContent: "center"
  },
  halo: {
    position: "absolute"
  },
  badge: {
    position: "absolute",
    right: 0,
    bottom: 0,
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center"
  },
  burst: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    bottom: 0
  },
  lockBreak: {
    position: "absolute",
    width: 28,
    height: 28,
    alignItems: "center",
    justifyContent: "center"
  },
  labelBox: {
    alignItems: "center",
    // Routes pass behind the titles; keep them readable.
    backgroundColor: colors.bg,
    borderRadius: 8
  },
  title: {
    ...typography.caption,
    fontWeight: "800",
    textAlign: "center",
    width: "100%"
  },
  stateText: {
    ...typography.caption,
    fontWeight: "700",
    textAlign: "center",
    width: "100%",
    marginTop: 1
  }
});
