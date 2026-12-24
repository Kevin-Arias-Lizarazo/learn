import React from "react";
import Animated, { interpolate, useAnimatedProps, type SharedValue } from "react-native-reanimated";
import { Circle, Line, Path, Rect, Text as SvgText } from "react-native-svg";
import { colors, svgFontFamily } from "../../theme";
import { VISUAL_SPECS } from "../../visuals/specs";
import { dashArray, lineLength, roundedRectPerimeter } from "../../visuals/geometry";
import { layoutBox, layoutText, VISUAL_LAYOUTS } from "../../visuals/layout";
import { ambientPulse, useVisualStory, VisualStoryFrame, windowProgress } from "./story";

const AnimatedRect = Animated.createAnimatedComponent(Rect);
const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const AnimatedLine = Animated.createAnimatedComponent(Line);
const AnimatedPath = Animated.createAnimatedComponent(Path);
const AnimatedText = Animated.createAnimatedComponent(SvgText);

interface VisualProps {
  replayKey: number;
}

/** Function machine: a named function is called, runs its step and returns to the caller. */
export function FunctionMachineVisual({ replayKey }: VisualProps) {
  const layout = VISUAL_LAYOUTS["function-machine"];
  const story = useVisualStory(VISUAL_SPECS["function-machine"], replayKey);
  const { time, ambient } = story;

  const caller = layoutBox(layout, "caller");
  const machine = layoutBox(layout, "machine");
  const screen = layoutBox(layout, "screen");
  const start = layoutText(layout, "start");
  const call = layoutText(layout, "call");
  const fin = layoutText(layout, "fin");
  const header = layoutText(layout, "header");
  const step = layoutText(layout, "step");
  const end = layoutText(layout, "end");
  const result = layoutText(layout, "result");

  const callerLength = roundedRectPerimeter(caller.w, caller.h, 14);
  const machineLength = roundedRectPerimeter(machine.w, machine.h, 16);
  const screenLength = roundedRectPerimeter(screen.w, screen.h, 12);
  const bridgeLength = lineLength(160, caller.y + caller.h, 160, machine.y);
  const screenArrowLength = lineLength(
    machine.x + machine.w,
    128,
    screen.x - 2,
    128
  );

  const callerProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 0, 1000);
    const done = windowProgress(time.value, 6400, 6900);
    const pulse = ambientPulse(ambient.value, done);
    return {
      opacity: p,
      strokeDashoffset: interpolate(p, [0, 1], [callerLength, 0]),
      fillOpacity: 0.5 + pulse * 0.2
    };
  });
  const startProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 150, 700)
  }));
  const callProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 350, 900)
  }));
  const finProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 650, 1200)
  }));
  const bridgeProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 1600, 2200);
    return { opacity: p, strokeDashoffset: interpolate(p, [0, 1], [bridgeLength, 0]) };
  });
  const machineProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 1600, 2700);
    const done = windowProgress(time.value, 6400, 6900);
    const pulse = ambientPulse(ambient.value, done);
    return {
      opacity: p,
      strokeDashoffset: interpolate(p, [0, 1], [machineLength, 0]),
      fillOpacity: 0.5 + pulse * 0.25
    };
  });
  const headerProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 2400, 3000)
  }));
  const stepProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 3400, 4100)
  }));
  const endProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 4600, 5200)
  }));
  const screenProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 5600, 6400);
    const done = windowProgress(time.value, 6400, 6900);
    const pulse = ambientPulse(ambient.value, done);
    return {
      opacity: p,
      strokeDashoffset: interpolate(p, [0, 1], [screenLength, 0]),
      fillOpacity: 0.55 + pulse * 0.25
    };
  });
  const screenArrowProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 5400, 6000);
    return {
      opacity: p,
      strokeDashoffset: interpolate(p, [0, 1], [screenArrowLength, 0])
    };
  });
  const resultProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 6000, 6700)
  }));
  const downTokenProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 1700, 2500);
    return {
      cx: 160,
      cy: interpolate(p, [0, 1], [caller.y + caller.h - 4, machine.y + 4]),
      r: 3.5,
      opacity: interpolate(time.value, [1600, 1750, 2400, 2700], [0, 1, 1, 0])
    };
  });
  const upTokenProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 5300, 6000);
    return {
      cx: 160,
      cy: interpolate(p, [0, 1], [machine.y + 4, caller.y + caller.h + 4]),
      r: 3.5,
      opacity: interpolate(time.value, [5200, 5350, 5900, 6200], [0, 1, 1, 0])
    };
  });

  return (
    <VisualStoryFrame story={story} label={VISUAL_SPECS["function-machine"].label}>
      <AnimatedRect
        x={caller.x}
        y={caller.y}
        width={caller.w}
        height={caller.h}
        rx={14}
        fill={colors.surfaceRaised}
        stroke={colors.primaryBright}
        strokeWidth={2.5}
        strokeDasharray={dashArray(callerLength)}
        animatedProps={callerProps}
      />
      <AnimatedText
        x={start.x}
        y={start.y}
        fontSize={start.fontSize}
        textAnchor={start.anchor}
        fill={colors.success}
        fontWeight="800"
        animatedProps={startProps}
        fontFamily={svgFontFamily}>
        {start.text}
      </AnimatedText>
      <AnimatedText
        x={call.x}
        y={call.y}
        fontSize={call.fontSize}
        textAnchor={call.anchor}
        fill={colors.text}
        fontWeight="800"
        animatedProps={callProps}
        fontFamily={svgFontFamily}>
        {call.text}
      </AnimatedText>
      <AnimatedText
        x={fin.x}
        y={fin.y}
        fontSize={fin.fontSize}
        textAnchor={fin.anchor}
        fill={colors.primaryBright}
        fontWeight="800"
        animatedProps={finProps}
        fontFamily={svgFontFamily}>
        {fin.text}
      </AnimatedText>

      <AnimatedLine
        x1={160}
        y1={caller.y + caller.h}
        x2={160}
        y2={machine.y}
        stroke={colors.border}
        strokeWidth={2}
        strokeDasharray={dashArray(bridgeLength)}
        animatedProps={bridgeProps}
      />

      <AnimatedRect
        x={machine.x}
        y={machine.y}
        width={machine.w}
        height={machine.h}
        rx={16}
        fill={colors.surface}
        stroke={colors.accent}
        strokeWidth={2.5}
        strokeDasharray={dashArray(machineLength)}
        animatedProps={machineProps}
      />
      <AnimatedText
        x={header.x}
        y={header.y}
        fontSize={header.fontSize}
        textAnchor={header.anchor}
        fill={colors.accent}
        fontWeight="800"
        animatedProps={headerProps}
        fontFamily={svgFontFamily}>
        {header.text}
      </AnimatedText>
      <AnimatedText
        x={step.x}
        y={step.y}
        fontSize={step.fontSize}
        textAnchor={step.anchor}
        fill={colors.textSoft}
        fontWeight="700"
        animatedProps={stepProps}
        fontFamily={svgFontFamily}>
        {step.text}
      </AnimatedText>
      <AnimatedText
        x={end.x}
        y={end.y}
        fontSize={end.fontSize}
        textAnchor={end.anchor}
        fill={colors.textMuted}
        fontWeight="800"
        animatedProps={endProps}
        fontFamily={svgFontFamily}>
        {end.text}
      </AnimatedText>

      <AnimatedLine
        x1={machine.x + machine.w}
        y1={128}
        x2={screen.x - 4}
        y2={128}
        stroke={colors.success}
        strokeWidth={2}
        strokeDasharray={dashArray(screenArrowLength)}
        animatedProps={screenArrowProps}
      />
      <AnimatedPath
        d={`M ${screen.x} 128 L ${screen.x - 7} 124 L ${screen.x - 7} 132 Z`}
        fill={colors.success}
        animatedProps={screenArrowProps}
      />
      <AnimatedRect
        x={screen.x}
        y={screen.y}
        width={screen.w}
        height={screen.h}
        rx={12}
        fill={colors.successSoft}
        stroke={colors.success}
        strokeWidth={2}
        strokeDasharray={dashArray(screenLength)}
        animatedProps={screenProps}
      />
      <AnimatedText
        x={result.x}
        y={result.y}
        fontSize={result.fontSize}
        textAnchor={result.anchor}
        fill={colors.text}
        fontWeight="800"
        animatedProps={resultProps}
        fontFamily={svgFontFamily}>
        {result.text}
      </AnimatedText>

      <AnimatedCircle fill={colors.warning} animatedProps={downTokenProps} />
      <AnimatedCircle fill={colors.success} animatedProps={upTokenProps} />
    </VisualStoryFrame>
  );
}

/** Function parameters: 2 enters slot a and 3 enters slot b. */
export function FunctionParametersVisual({ replayKey }: VisualProps) {
  const layout = VISUAL_LAYOUTS["function-parameters"];
  const story = useVisualStory(VISUAL_SPECS["function-parameters"], replayKey);
  const { time, ambient } = story;

  const headerBox = layoutBox(layout, "header");
  const slotA = layoutBox(layout, "slotA");
  const slotB = layoutBox(layout, "slotB");
  const headerText = layoutText(layout, "headerText");
  const slotALabel = layoutText(layout, "slotALabel");
  const slotAValue = layoutText(layout, "slotAValue");
  const slotBLabel = layoutText(layout, "slotBLabel");
  const slotBValue = layoutText(layout, "slotBValue");
  const callText = layoutText(layout, "callText");
  const bottom = layoutText(layout, "bottom");

  const headerLength = roundedRectPerimeter(headerBox.w, headerBox.h, 12);
  const slotALength = roundedRectPerimeter(slotA.w, slotA.h, 14);
  const slotBLength = roundedRectPerimeter(slotB.w, slotB.h, 14);

  const headerBoxProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 0, 900);
    return { opacity: p, strokeDashoffset: interpolate(p, [0, 1], [headerLength, 0]) };
  });
  const headerTextProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 250, 900)
  }));
  const callTextProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 0, 700)
  }));
  const slotAProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 500, 1300);
    const done = windowProgress(time.value, 6000, 6500);
    const pulse = ambientPulse(ambient.value, done);
    return {
      opacity: p,
      strokeDashoffset: interpolate(p, [0, 1], [slotALength, 0]),
      fillOpacity: 0.5 + pulse * 0.25
    };
  });
  const slotBProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 700, 1500);
    const done = windowProgress(time.value, 6000, 6500);
    const pulse = ambientPulse(ambient.value, done);
    return {
      opacity: p,
      strokeDashoffset: interpolate(p, [0, 1], [slotBLength, 0]),
      fillOpacity: 0.5 + (1 - pulse) * 0.25
    };
  });
  const slotALabelProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 800, 1400)
  }));
  const slotBLabelProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 1000, 1600)
  }));
  const slotAValueProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 2800, 3350)
  }));
  const slotBValueProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 4500, 5050)
  }));
  const tokenAProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 1900, 2750);
    return {
      cx: interpolate(p, [0, 1], [72, slotA.x + slotA.w / 2]),
      cy: interpolate(p, [0, 1], [140, slotA.y + slotA.h / 2]),
      r: 10,
      opacity: interpolate(time.value, [1800, 1950, 2700, 3000], [0, 1, 1, 0])
    };
  });
  const tokenBProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 3600, 4450);
    return {
      cx: interpolate(p, [0, 1], [248, slotB.x + slotB.w / 2]),
      cy: interpolate(p, [0, 1], [140, slotB.y + slotB.h / 2]),
      r: 10,
      opacity: interpolate(time.value, [3500, 3650, 4400, 4700], [0, 1, 1, 0])
    };
  });
  const bottomProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 5200, 6000)
  }));

  return (
    <VisualStoryFrame story={story} label={VISUAL_SPECS["function-parameters"].label}>
      <AnimatedRect
        x={headerBox.x}
        y={headerBox.y}
        width={headerBox.w}
        height={headerBox.h}
        rx={12}
        fill={colors.surfaceRaised}
        stroke={colors.primaryBright}
        strokeWidth={2.5}
        strokeDasharray={dashArray(headerLength)}
        animatedProps={headerBoxProps}
      />
      <AnimatedText
        x={headerText.x}
        y={headerText.y}
        fontSize={headerText.fontSize}
        textAnchor={headerText.anchor}
        fill={colors.primaryBright}
        fontWeight="800"
        animatedProps={headerTextProps}
        fontFamily={svgFontFamily}>
        {headerText.text}
      </AnimatedText>
      <AnimatedRect
        x={slotA.x}
        y={slotA.y}
        width={slotA.w}
        height={slotA.h}
        rx={14}
        fill={colors.surface}
        stroke={colors.accent}
        strokeWidth={2.5}
        strokeDasharray={dashArray(slotALength)}
        animatedProps={slotAProps}
      />
      <AnimatedRect
        x={slotB.x}
        y={slotB.y}
        width={slotB.w}
        height={slotB.h}
        rx={14}
        fill={colors.surface}
        stroke={colors.accent}
        strokeWidth={2.5}
        strokeDasharray={dashArray(slotBLength)}
        animatedProps={slotBProps}
      />
      <AnimatedText
        x={slotALabel.x}
        y={slotALabel.y}
        fontSize={slotALabel.fontSize}
        textAnchor={slotALabel.anchor}
        fill={colors.accent}
        fontWeight="800"
        animatedProps={slotALabelProps}
        fontFamily={svgFontFamily}>
        {slotALabel.text}
      </AnimatedText>
      <AnimatedText
        x={slotAValue.x}
        y={slotAValue.y}
        fontSize={slotAValue.fontSize}
        textAnchor={slotAValue.anchor}
        fill={colors.text}
        fontWeight="800"
        animatedProps={slotAValueProps}
        fontFamily={svgFontFamily}>
        {slotAValue.text}
      </AnimatedText>
      <AnimatedText
        x={slotBLabel.x}
        y={slotBLabel.y}
        fontSize={slotBLabel.fontSize}
        textAnchor={slotBLabel.anchor}
        fill={colors.accent}
        fontWeight="800"
        animatedProps={slotBLabelProps}
        fontFamily={svgFontFamily}>
        {slotBLabel.text}
      </AnimatedText>
      <AnimatedText
        x={slotBValue.x}
        y={slotBValue.y}
        fontSize={slotBValue.fontSize}
        textAnchor={slotBValue.anchor}
        fill={colors.text}
        fontWeight="800"
        animatedProps={slotBValueProps}
        fontFamily={svgFontFamily}>
        {slotBValue.text}
      </AnimatedText>
      <AnimatedText
        x={callText.x}
        y={callText.y}
        fontSize={callText.fontSize}
        textAnchor={callText.anchor}
        fill={colors.textSoft}
        fontWeight="700"
        animatedProps={callTextProps}
        fontFamily={svgFontFamily}>
        {callText.text}
      </AnimatedText>
      <AnimatedCircle fill={colors.warning} animatedProps={tokenAProps} />
      <AnimatedCircle fill={colors.success} animatedProps={tokenBProps} />
      <AnimatedText
        x={bottom.x}
        y={bottom.y}
        fontSize={bottom.fontSize}
        textAnchor={bottom.anchor}
        fill={colors.textMuted}
        fontWeight="700"
        animatedProps={bottomProps}
        fontFamily={svgFontFamily}>
        {bottom.text}
      </AnimatedText>
    </VisualStoryFrame>
  );
}

/** Function return: RETORNAR sends the value back and the caller stores it. */
export function FunctionReturnVisual({ replayKey }: VisualProps) {
  const layout = VISUAL_LAYOUTS["function-return"];
  const story = useVisualStory(VISUAL_SPECS["function-return"], replayKey);
  const { time, ambient } = story;

  const func = layoutBox(layout, "func");
  const caller = layoutBox(layout, "caller");
  const header = layoutText(layout, "header");
  const calc = layoutText(layout, "calc");
  const returnText = layoutText(layout, "return");
  const end = layoutText(layout, "end");
  const call = layoutText(layout, "call");
  const result = layoutText(layout, "result");

  const funcLength = roundedRectPerimeter(func.w, func.h, 16);
  const callerLength = roundedRectPerimeter(caller.w, caller.h, 14);
  const bridgeLength = lineLength(160, func.y + func.h, 160, caller.y);

  const funcProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 0, 1000);
    const done = windowProgress(time.value, 6600, 7100);
    const pulse = ambientPulse(ambient.value, done);
    return {
      opacity: p,
      strokeDashoffset: interpolate(p, [0, 1], [funcLength, 0]),
      fillOpacity: 0.45 + pulse * 0.2
    };
  });
  const headerProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 200, 800)
  }));
  const calcProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 800, 1400)
  }));
  const returnProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 1900, 2600)
  }));
  const endProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 2800, 3400)
  }));
  const callerProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 0, 1000);
    const done = windowProgress(time.value, 6600, 7100);
    const pulse = ambientPulse(ambient.value, done);
    return {
      opacity: p,
      strokeDashoffset: interpolate(p, [0, 1], [callerLength, 0]),
      fillOpacity: 0.5 + pulse * 0.25
    };
  });
  const callProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 300, 950)
  }));
  const resultProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, 5800, 6600)
  }));
  const bridgeProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 3800, 4600);
    return { opacity: p, strokeDashoffset: interpolate(p, [0, 1], [bridgeLength, 0]) };
  });
  const tokenProps = useAnimatedProps(() => {
    const p = windowProgress(time.value, 3900, 4800);
    return {
      cx: 160,
      cy: interpolate(p, [0, 1], [func.y + func.h - 2, caller.y - 2]),
      r: 4.5,
      opacity: interpolate(time.value, [3800, 3950, 4700, 4900], [0, 1, 1, 0])
    };
  });

  return (
    <VisualStoryFrame story={story} label={VISUAL_SPECS["function-return"].label}>
      <AnimatedRect
        x={func.x}
        y={func.y}
        width={func.w}
        height={func.h}
        rx={16}
        fill={colors.surface}
        stroke={colors.primaryBright}
        strokeWidth={2.5}
        strokeDasharray={dashArray(funcLength)}
        animatedProps={funcProps}
      />
      <AnimatedText
        x={header.x}
        y={header.y}
        fontSize={header.fontSize}
        textAnchor={header.anchor}
        fill={colors.primaryBright}
        fontWeight="800"
        animatedProps={headerProps}
        fontFamily={svgFontFamily}>
        {header.text}
      </AnimatedText>
      <AnimatedText
        x={calc.x}
        y={calc.y}
        fontSize={calc.fontSize}
        textAnchor={calc.anchor}
        fill={colors.textSoft}
        fontWeight="700"
        animatedProps={calcProps}
        fontFamily={svgFontFamily}>
        {calc.text}
      </AnimatedText>
      <AnimatedText
        x={returnText.x}
        y={returnText.y}
        fontSize={returnText.fontSize}
        textAnchor={returnText.anchor}
        fill={colors.success}
        fontWeight="800"
        animatedProps={returnProps}
        fontFamily={svgFontFamily}>
        {returnText.text}
      </AnimatedText>
      <AnimatedText
        x={end.x}
        y={end.y}
        fontSize={end.fontSize}
        textAnchor={end.anchor}
        fill={colors.textMuted}
        fontWeight="800"
        animatedProps={endProps}
        fontFamily={svgFontFamily}>
        {end.text}
      </AnimatedText>

      <AnimatedLine
        x1={160}
        y1={func.y + func.h}
        x2={160}
        y2={caller.y - 1}
        stroke={colors.accent}
        strokeWidth={2.5}
        strokeDasharray={dashArray(bridgeLength)}
        animatedProps={bridgeProps}
      />
      <AnimatedPath
        d={`M 160 ${caller.y} L 156 ${caller.y - 7} L 164 ${caller.y - 7} Z`}
        fill={colors.accent}
        animatedProps={bridgeProps}
      />
      <AnimatedCircle fill={colors.success} animatedProps={tokenProps} />

      <AnimatedRect
        x={caller.x}
        y={caller.y}
        width={caller.w}
        height={caller.h}
        rx={14}
        fill={colors.surfaceRaised}
        stroke={colors.primaryBright}
        strokeWidth={2.5}
        strokeDasharray={dashArray(callerLength)}
        animatedProps={callerProps}
      />
      <AnimatedText
        x={call.x}
        y={call.y}
        fontSize={call.fontSize}
        textAnchor={call.anchor}
        fill={colors.text}
        fontWeight="700"
        animatedProps={callProps}
        fontFamily={svgFontFamily}>
        {call.text}
      </AnimatedText>
      <AnimatedText
        x={result.x}
        y={result.y}
        fontSize={result.fontSize}
        textAnchor={result.anchor}
        fill={colors.success}
        fontWeight="800"
        animatedProps={resultProps}
        fontFamily={svgFontFamily}>
        {result.text}
      </AnimatedText>
    </VisualStoryFrame>
  );
}
