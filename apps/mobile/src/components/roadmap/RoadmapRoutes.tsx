import React, { useEffect } from "react";
import Svg, { Path } from "react-native-svg";
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedProps,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming
} from "react-native-reanimated";
import type { RoadmapLayoutEdge } from "../../logic/roadmap";
import { dashArray } from "../../visuals/geometry";
import { colors } from "../../theme";

const AnimatedPath = Animated.createAnimatedComponent(Path);

export interface EdgeTiming {
  delay: number;
  duration: number;
}

interface RouteLineProps {
  edge: RoadmapLayoutEdge;
  timing: EdgeTiming;
  animateIntro: boolean;
  reduced: boolean;
  unlockKey: number;
}

function RouteLine({
  edge,
  timing,
  animateIntro,
  reduced,
  unlockKey
}: RouteLineProps) {
  const open = edge.open;
  const baseColor = open ? colors.accent : colors.primaryDeep;
  const baseWidth = open ? 2.6 : 1.8;
  const baseOpacity = open ? 0.85 : 0.38;
  const pulse = Math.max(8, Math.min(18, edge.length * 0.12));

  const draw = useSharedValue(reduced || !animateIntro ? 1 : 0);
  const flow = useSharedValue(0);
  const glow = useSharedValue(0);

  useEffect(() => {
    cancelAnimation(draw);
    if (reduced || !animateIntro) {
      draw.value = 1;
      return;
    }
    draw.value = 0;
    draw.value = withDelay(
      timing.delay,
      withTiming(1, {
        duration: timing.duration,
        easing: Easing.inOut(Easing.quad)
      })
    );
    return () => {
      cancelAnimation(draw);
    };
  }, [animateIntro, reduced, timing.delay, timing.duration, draw]);

  useEffect(() => {
    cancelAnimation(flow);
    if (!open || reduced) {
      flow.value = 0;
      return;
    }
    flow.value = 0;
    flow.value = withRepeat(
      withTiming(1, {
        duration: Math.max(1500, Math.min(3600, edge.length * 9)),
        easing: Easing.linear
      }),
      -1,
      false
    );
    return () => {
      cancelAnimation(flow);
    };
  }, [open, reduced, edge.length, flow]);

  useEffect(() => {
    cancelAnimation(glow);
    if (unlockKey <= 0 || reduced) {
      glow.value = 0;
      return;
    }
    glow.value = 0;
    glow.value = withSequence(
      withTiming(1, { duration: 180, easing: Easing.out(Easing.quad) }),
      withTiming(0, { duration: 900, easing: Easing.inOut(Easing.quad) })
    );
    return () => {
      cancelAnimation(glow);
    };
  }, [unlockKey, reduced, glow]);

  const baseProps = useAnimatedProps(() => ({
    strokeDashoffset: edge.length * (1 - draw.value),
    strokeWidth: baseWidth + glow.value * 3.4,
    opacity: baseOpacity + glow.value * 0.15
  }));

  const flowProps = useAnimatedProps(() => ({
    strokeDashoffset: -flow.value * pulse * 2
  }));

  return (
    <>
      <AnimatedPath
        d={edge.path}
        stroke={baseColor}
        strokeLinecap="round"
        fill="none"
        strokeDasharray={dashArray(edge.length)}
        animatedProps={baseProps}
      />
      {open && !reduced ? (
        <AnimatedPath
          d={edge.path}
          stroke={colors.warning}
          strokeWidth={2.2}
          strokeLinecap="round"
          fill="none"
          strokeDasharray={dashArray(pulse)}
          animatedProps={flowProps}
        />
      ) : null}
    </>
  );
}

interface Props {
  width: number;
  height: number;
  edges: readonly RoadmapLayoutEdge[];
  edgeTimings: ReadonlyMap<string, EdgeTiming>;
  animateIntro: boolean;
  reduced: boolean;
  unlockKeys: Readonly<Record<string, number>>;
}

/** SVG layer with one luminous route per dependency edge. */
export function RoadmapRoutes({
  width,
  height,
  edges,
  edgeTimings,
  animateIntro,
  reduced,
  unlockKeys
}: Props) {
  return (
    <Svg
      pointerEvents="none"
      aria-hidden
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{ position: "absolute", left: 0, top: 0 }}
    >
      {edges.map((edge) => (
        <RouteLine
          key={edge.id}
          edge={edge}
          timing={edgeTimings.get(edge.id) ?? { delay: 0, duration: 340 }}
          animateIntro={animateIntro}
          reduced={reduced}
          unlockKey={unlockKeys[edge.to] ?? 0}
        />
      ))}
    </Svg>
  );
}
