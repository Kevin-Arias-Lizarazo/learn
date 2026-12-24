import React from "react";
import Animated, { interpolate, useAnimatedProps } from "react-native-reanimated";
import { Circle, Path, Rect, Text as SvgText } from "react-native-svg";
import { colors, svgFontFamily } from "../../theme";
import { VISUAL_SPECS } from "../../visuals/specs";
import {
  cubicBezierLength,
  dashArray,
  lineLength,
  roundedRectPerimeter
} from "../../visuals/geometry";
import { ambientPulse, useVisualStory, VisualStoryFrame, windowProgress } from "./story";

const AnimatedRect = Animated.createAnimatedComponent(Rect);
const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const AnimatedPath = Animated.createAnimatedComponent(Path);
const AnimatedText = Animated.createAnimatedComponent(SvgText);

interface VisualProps {
  replayKey: number;
}

const LOOP_PATH_LENGTH = cubicBezierLength(
  [68, 155],
  [34, 155],
  [34, 40],
  [104, 40]
);
const LOOP_COND_LENGTH = roundedRectPerimeter(112, 48, 14);
const LOOP_BODY_LENGTH = roundedRectPerimeter(172, 42, 14);
const PARA_LENGTH = roundedRectPerimeter(92, 60, 14);
const PARA_ARROW_LENGTH = lineLength(120, 68, 144, 55);
const ACCUMULATOR_LENGTH = roundedRectPerimeter(116, 98, 16);

/** MIENTRAS loop: checks the condition at the top, repeats until false. */
export function LoopWhileVisual({ replayKey }: VisualProps) {
  const story = useVisualStory(VISUAL_SPECS["loop-while"], replayKey);
  const { time, ambient } = story;

  const condProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 0, 900);
    const done = windowProgress(time.value, 7900, 8400);
    const pulse = ambientPulse(ambient.value, done);
    return {
      opacity: p,
      strokeDashoffset: interpolate(p, [0, 1], [LOOP_COND_LENGTH, 0]),
      fillOpacity: 0.55 + pulse * 0.25
    };
  });
  const loopProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 900, 2100);
    return {
      opacity: p * 0.8,
      strokeDashoffset: interpolate(p, [0, 1], [LOOP_PATH_LENGTH, 0])
    };
  });
  const bodyProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 900, 1700);
    const active = windowProgress(time.value, 4200, 6300);
    return {
      opacity: p,
      strokeDashoffset: interpolate(p, [0, 1], [LOOP_BODY_LENGTH, 0]),
      fillOpacity: 0.45 + Math.sin(active * Math.PI) * 0.35
    };
  });
  const counterBoxProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 1000, 1700)
  }));
  const tokenProps = useAnimatedProps(() => {
    const t = time.value;
    const p = windowProgress(t, 4200, 6300);
    const angle = -Math.PI / 2 + p * Math.PI * 2 * 3;
    return {
      cx: 160 + Math.cos(angle) * 78,
      cy: 96 + Math.sin(angle) * 54,
      opacity: interpolate(t, [4100, 4300, 6200, 6400], [0, 1, 1, 0])
    };
  });
  const trueBadge = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 1900, 2300) * (1 - windowProgress(time.value, 6300, 6600))
  }));
  const falseBadge = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 6450, 6800)
  }));
  const finishProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 6800, 7500)
  }));
  const v0 = useAnimatedProps(() => ({ opacity: windowProgress(time.value, 1000, 1300) * (1 - windowProgress(time.value, 4150, 4250)) }));
  const v1 = useAnimatedProps(() => ({ opacity: windowProgress(time.value, 4200, 4300) * (1 - windowProgress(time.value, 4850, 4950)) }));
  const v2 = useAnimatedProps(() => ({ opacity: windowProgress(time.value, 4900, 5000) * (1 - windowProgress(time.value, 5550, 5650)) }));
  const v3 = useAnimatedProps(() => ({ opacity: windowProgress(time.value, 5600, 5700) }));

  return (
    <VisualStoryFrame story={story} label={VISUAL_SPECS["loop-while"].label}>
      <AnimatedPath
        d="M 68 155 C 34 155 34 40 104 40"
        fill="none"
        stroke={colors.accent}
        strokeWidth={2.5}
        strokeDasharray={dashArray(LOOP_PATH_LENGTH)}
        animatedProps={loopProps}
      />
      <SvgText x={8} y={58} fill={colors.accent} fontSize={9} fontWeight="700" fontFamily={svgFontFamily}>
        vuelve
      </SvgText>

      <AnimatedRect
        x={104}
        y={16}
        width={112}
        height={48}
        rx={14}
        fill={colors.primaryDeep}
        stroke={colors.primaryBright}
        strokeWidth={2.5}
        strokeDasharray={dashArray(LOOP_COND_LENGTH)}
        animatedProps={condProps}
      />
      <SvgText x={160} y={34} fill={colors.text} fontSize={12} fontWeight="800" textAnchor="middle" fontFamily={svgFontFamily}>
        MIENTRAS
      </SvgText>
      <SvgText x={160} y={52} fill={colors.textSoft} fontSize={11} textAnchor="middle" fontFamily={svgFontFamily}>
        contador &lt; 3
      </SvgText>
      <AnimatedText x={160} y={80} fill={colors.success} fontSize={11} fontWeight="800" textAnchor="middle" animatedProps={trueBadge} fontFamily={svgFontFamily}>
        verdadero: sigue
      </AnimatedText>
      <AnimatedText x={160} y={80} fill={colors.warning} fontSize={11} fontWeight="800" textAnchor="middle" animatedProps={falseBadge} fontFamily={svgFontFamily}>
        falso: termina
      </AnimatedText>

      <AnimatedRect
        x={68}
        y={134}
        width={172}
        height={42}
        rx={14}
        fill={colors.surfaceRaised}
        stroke={colors.accent}
        strokeWidth={2.5}
        strokeDasharray={dashArray(LOOP_BODY_LENGTH)}
        animatedProps={bodyProps}
      />
      <SvgText x={154} y={160} fill={colors.text} fontSize={10} fontWeight="700" textAnchor="middle" fontFamily={svgFontFamily}>
        contador ← contador + 1
      </SvgText>

      <AnimatedRect
        x={244}
        y={48}
        width={64}
        height={56}
        rx={12}
        fill={colors.surface}
        stroke={colors.warning}
        strokeWidth={2}
        animatedProps={counterBoxProps}
      />
      <SvgText x={276} y={63} fill={colors.warning} fontSize={9} fontWeight="800" textAnchor="middle" fontFamily={svgFontFamily}>
        contador
      </SvgText>
      <AnimatedText x={276} y={92} fill={colors.text} fontSize={20} fontWeight="800" textAnchor="middle" animatedProps={v0} fontFamily={svgFontFamily}>0</AnimatedText>
      <AnimatedText x={276} y={92} fill={colors.text} fontSize={20} fontWeight="800" textAnchor="middle" animatedProps={v1} fontFamily={svgFontFamily}>1</AnimatedText>
      <AnimatedText x={276} y={92} fill={colors.text} fontSize={20} fontWeight="800" textAnchor="middle" animatedProps={v2} fontFamily={svgFontFamily}>2</AnimatedText>
      <AnimatedText x={276} y={92} fill={colors.text} fontSize={20} fontWeight="800" textAnchor="middle" animatedProps={v3} fontFamily={svgFontFamily}>3</AnimatedText>

      <AnimatedRect
        x={98}
        y={104}
        width={124}
        height={22}
        rx={8}
        fill={colors.successSoft}
        stroke={colors.success}
        strokeWidth={2}
        animatedProps={finishProps}
      />
      <AnimatedText x={160} y={119} fill={colors.success} fontSize={10} fontWeight="800" textAnchor="middle" animatedProps={finishProps} fontFamily={svgFontFamily}>
        fin del bucle
      </AnimatedText>

      <AnimatedCircle cx={160} cy={42} r={6} fill={colors.warning} animatedProps={tokenProps} />
    </VisualStoryFrame>
  );
}

/** PARA loop: fixed count with control variable i = 1, 2, 3 then stops at 4. */
export function LoopCountVisual({ replayKey }: VisualProps) {
  const story = useVisualStory(VISUAL_SPECS["loop-count"], replayKey);
  const { time, ambient } = story;

  const headerProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 0, 700)
  }));
  const boxProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 500, 1300);
    const done = windowProgress(time.value, 7500, 8000);
    const pulse = ambientPulse(ambient.value, done);
    return {
      opacity: p,
      strokeDashoffset: interpolate(p, [0, 1], [PARA_LENGTH, 0]),
      fillOpacity: 0.55 + pulse * 0.25
    };
  });
  const slotsProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 1000, 1800)
  }));
  const finishProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 6500, 7200)
  }));
  const arrowProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 1400, 2200);
    return { opacity: p, strokeDashoffset: interpolate(p, [0, 1], [PARA_ARROW_LENGTH, 0]) };
  });

  return (
    <VisualStoryFrame story={story} label={VISUAL_SPECS["loop-count"].label}>
      <AnimatedText x={160} y={20} fill={colors.primaryBright} fontSize={13} fontWeight="800" textAnchor="middle" animatedProps={headerProps} fontFamily={svgFontFamily}>
        PARA i ← 1 HASTA 3
      </AnimatedText>

      <AnimatedRect
        x={24}
        y={40}
        width={92}
        height={60}
        rx={14}
        fill={colors.surfaceRaised}
        stroke={colors.warning}
        strokeWidth={2.5}
        strokeDasharray={dashArray(PARA_LENGTH)}
        animatedProps={boxProps}
      />
      <SvgText x={70} y={58} fill={colors.warning} fontSize={11} fontWeight="800" textAnchor="middle" fontFamily={svgFontFamily}>
        variable i
      </SvgText>
      <AnimatedText x={70} y={90} fill={colors.text} fontSize={22} fontWeight="800" textAnchor="middle" animatedProps={useDashProps(time)} fontFamily={svgFontFamily}>
        —
      </AnimatedText>
      <AnimatedText x={70} y={90} fill={colors.text} fontSize={22} fontWeight="800" textAnchor="middle" animatedProps={useValueProps(time, 2000, 4000)} fontFamily={svgFontFamily}>1</AnimatedText>
      <AnimatedText x={70} y={90} fill={colors.text} fontSize={22} fontWeight="800" textAnchor="middle" animatedProps={useValueProps(time, 4000, 5000)} fontFamily={svgFontFamily}>2</AnimatedText>
      <AnimatedText x={70} y={90} fill={colors.text} fontSize={22} fontWeight="800" textAnchor="middle" animatedProps={useValueProps(time, 5000, 6000)} fontFamily={svgFontFamily}>3</AnimatedText>
      <AnimatedText x={70} y={90} fill={colors.warning} fontSize={22} fontWeight="800" textAnchor="middle" animatedProps={useValueProps(time, 6000, 9999)} fontFamily={svgFontFamily}>4</AnimatedText>

      <AnimatedPath
        d="M 120 68 L 144 55"
        fill="none"
        stroke={colors.border}
        strokeWidth={2}
        strokeDasharray={dashArray(PARA_ARROW_LENGTH)}
        animatedProps={arrowProps}
      />

      {SLOTS.map((slot, index) => (
        <IterationSlot
          key={slot.label}
          index={index}
          y={slot.y}
          time={time}
          activeStart={slot.activeStart}
          activeEnd={slot.activeEnd}
        />
      ))}
      <AnimatedRect
        x={75}
        y={154}
        width={170}
        height={22}
        rx={10}
        fill={colors.surfaceSoft}
        stroke={colors.warning}
        strokeWidth={1.5}
        animatedProps={finishProps}
      />
      <AnimatedText x={160} y={169} fill={colors.warning} fontSize={9} fontWeight="800" textAnchor="middle" animatedProps={finishProps} fontFamily={svgFontFamily}>
        i = 4 pasó el límite: fin
      </AnimatedText>
    </VisualStoryFrame>
  );
}

const SLOTS = [
  { label: "Vuelta 1", y: 38, activeStart: 2000, activeEnd: 4000, checkAt: 3700 },
  { label: "Vuelta 2", y: 74, activeStart: 4000, activeEnd: 5000, checkAt: 4950 },
  { label: "Vuelta 3", y: 110, activeStart: 5000, activeEnd: 6000, checkAt: 5950 }
] as const;

function useDashProps(time: ReturnType<typeof useVisualStory>["time"]) {
  return useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 700, 1200) * (1 - windowProgress(time.value, 1950, 2050))
  }));
}

function useValueProps(
  time: ReturnType<typeof useVisualStory>["time"],
  start: number,
  end: number
) {
  return useAnimatedProps(() => ({
    opacity:
      windowProgress(time.value, start, start + 100) *
      (1 - windowProgress(time.value, end - 100, end))
  }));
}

function IterationSlot({
  index,
  y,
  time,
  activeStart,
  activeEnd
}: {
  index: number;
  y: number;
  time: ReturnType<typeof useVisualStory>["time"];
  activeStart: number;
  activeEnd: number;
}) {
  const slot = SLOTS[index];
  const frameProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 1000 + index * 160, 1600 + index * 160)
  }));
  const focusProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, activeStart, activeEnd);
    return { opacity: p > 0 && p < 1 ? 0.5 + 0.4 * Math.sin(p * Math.PI) : 0 };
  });
  const checkProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, (slot?.checkAt ?? 0), (slot?.checkAt ?? 0) + 180);
    return { opacity: p, r: interpolate(p, [0, 1], [0, 11]) };
  });
  return (
    <>
      <AnimatedRect
        x={150}
        y={y}
        width={144}
        height={30}
        rx={10}
        fill={colors.surfaceRaised}
        stroke={colors.border}
        strokeWidth={1.5}
        animatedProps={frameProps}
      />
      <SvgText x={162} y={y + 20} fill={colors.textSoft} fontSize={11} fontWeight="700" fontFamily={svgFontFamily}>
        {slot?.label}
      </SvgText>
      <AnimatedRect
        x={146}
        y={y - 4}
        width={152}
        height={38}
        rx={13}
        fill="none"
        stroke={colors.primaryBright}
        strokeWidth={2.5}
        animatedProps={focusProps}
      />
      <AnimatedCircle cx={278} cy={y + 15} fill={colors.success} animatedProps={checkProps} />
      <SvgText x={278} y={y + 20} fill={colors.bg} fontSize={10} fontWeight="800" textAnchor="middle" fontFamily={svgFontFamily}>
        ✓
      </SvgText>
    </>
  );
}

/** Accumulator: total starts at 0 and adds 4, 6, 2 one by one to 12. */
export function AccumulatorVisual({ replayKey }: VisualProps) {
  const story = useVisualStory(VISUAL_SPECS["accumulator"], replayKey);
  const { time, ambient } = story;

  const boxProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 0, 900);
    const done = windowProgress(time.value, 8400, 8800);
    const pulse = ambientPulse(ambient.value, done);
    return {
      opacity: p,
      strokeDashoffset: interpolate(p, [0, 1], [ACCUMULATOR_LENGTH, 0]),
      fillOpacity: 0.55 + pulse * 0.25
    };
  });
  const ringProps = useAnimatedProps(() => {
    const arrivals = [
      windowProgress(time.value, 4200, 4800),
      windowProgress(time.value, 6000, 6600),
      windowProgress(time.value, 7700, 8300)
    ];
    const active = Math.max(...arrivals);
    const done = windowProgress(time.value, 8400, 8800);
    const pulse = ambientPulse(ambient.value, done);
    return {
      opacity: active > 0 && active < 1 ? Math.sin(active * Math.PI) * 0.7 : done * (0.25 + pulse * 0.35),
      r: 55 + pulse * 6
    };
  });
  const finalLine = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 8100, 8600)
  }));

  return (
    <VisualStoryFrame story={story} label={VISUAL_SPECS["accumulator"].label}>
      <AnimatedRect
        x={188}
        y={46}
        width={116}
        height={98}
        rx={16}
        fill={colors.surfaceRaised}
        stroke={colors.primaryBright}
        strokeWidth={2.5}
        strokeDasharray={dashArray(ACCUMULATOR_LENGTH)}
        animatedProps={boxProps}
      />
      <SvgText x={246} y={66} fill={colors.primaryBright} fontSize={11} fontWeight="800" textAnchor="middle" fontFamily={svgFontFamily}>
        total
      </SvgText>
      <AnimatedCircle cx={246} cy={96} fill="none" stroke={colors.accent} strokeWidth={2} animatedProps={ringProps} />
      <AnimatedText x={246} y={108} fill={colors.textDim} fontSize={20} fontWeight="800" textAnchor="middle" animatedProps={useAccumulatorValueProps(time, 700, 1800)} fontFamily={svgFontFamily}>
        —
      </AnimatedText>
      <AnimatedText x={246} y={108} fill={colors.text} fontSize={26} fontWeight="800" textAnchor="middle" animatedProps={useAccumulatorValueProps(time, 1800, 4300)} fontFamily={svgFontFamily}>
        0
      </AnimatedText>
      <AnimatedText x={246} y={108} fill={colors.warning} fontSize={26} fontWeight="800" textAnchor="middle" animatedProps={useAccumulatorValueProps(time, 4300, 6100)} fontFamily={svgFontFamily}>
        4
      </AnimatedText>
      <AnimatedText x={246} y={108} fill={colors.accent} fontSize={26} fontWeight="800" textAnchor="middle" animatedProps={useAccumulatorValueProps(time, 6100, 7800)} fontFamily={svgFontFamily}>
        10
      </AnimatedText>
      <AnimatedText x={246} y={108} fill={colors.success} fontSize={26} fontWeight="800" textAnchor="middle" animatedProps={useAccumulatorValueProps(time, 7800, 99999)} fontFamily={svgFontFamily}>
        12
      </AnimatedText>

      {ITEMS.map((item) => (
        <g key={item.value}>
          <Circle cx={62} cy={item.y} r={18} fill={item.color} opacity={0.28} />
          <SvgText x={62} y={item.y + 5} fill={colors.text} fontSize={15} fontWeight="800" textAnchor="middle" fontFamily={svgFontFamily}>
            {item.value}
          </SvgText>
        </g>
      ))}
      <SvgText x={62} y={38} fill={colors.textMuted} fontSize={10} fontWeight="700" textAnchor="middle" fontFamily={svgFontFamily}>
        sumandos
      </SvgText>

      {ITEMS.map((item) => (
        <TravelItem key={`token-${item.value}`} item={item} time={time} />
      ))}

      <AnimatedText x={160} y={176} fill={colors.textSoft} fontSize={11} fontWeight="700" textAnchor="middle" animatedProps={finalLine} fontFamily={svgFontFamily}>
        0 + 4 + 6 + 2 = 12
      </AnimatedText>
    </VisualStoryFrame>
  );
}

const ITEMS = [
  { value: 4, y: 62, color: colors.warning, start: 3700, arrive: 4300 },
  { value: 6, y: 102, color: colors.accent, start: 5500, arrive: 6100 },
  { value: 2, y: 142, color: colors.success, start: 7200, arrive: 7800 }
] as const;

function useAccumulatorValueProps(
  time: ReturnType<typeof useVisualStory>["time"],
  start: number,
  end: number
) {
  return useAnimatedProps(() => ({
    opacity:
      windowProgress(time.value, start, start + 120) *
      (1 - windowProgress(time.value, end - 120, end))
  }));
}

function TravelItem({
  item,
  time
}: {
  item: (typeof ITEMS)[number];
  time: ReturnType<typeof useVisualStory>["time"];
}) {
  const tokenProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, item.start, item.arrive);
    return {
      cx: interpolate(p, [0, 1], [62, 236]),
      cy: interpolate(p, [0, 1], [item.y, 96]) - Math.sin(p * Math.PI) * 14,
      opacity: interpolate(p, [0, 0.08, 0.88, 1], [0, 1, 1, 0])
    };
  });
  const textProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, item.start, item.arrive);
    return {
      x: interpolate(p, [0, 1], [62, 236]),
      y: interpolate(p, [0, 1], [item.y, 96]) - Math.sin(p * Math.PI) * 14 + 5,
      opacity: interpolate(p, [0, 0.08, 0.88, 1], [0, 1, 1, 0])
    };
  });
  return (
    <>
      <AnimatedCircle cx={62} cy={item.y} r={16} fill={item.color} animatedProps={tokenProps} />
      <AnimatedText x={62} y={item.y + 5} fill={colors.bg} fontSize={14} fontWeight="800" textAnchor="middle" animatedProps={textProps} fontFamily={svgFontFamily}>
        {item.value}
      </AnimatedText>
    </>
  );
}
