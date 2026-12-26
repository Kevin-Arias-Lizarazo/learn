import React from "react";
import { colors } from "../../theme";
import { layoutBox, layoutText, VISUAL_LAYOUTS } from "../../visuals/layout";
import { VISUAL_SPECS } from "../../visuals/specs";
import { ActiveLine, ChangingValue, LayoutText, MovingToken } from "./MotionParts";
import { useVisualStory, VisualStoryFrame } from "./story";
import { HaloRect, RevealRect } from "./VisualParts";

interface VisualProps {
  replayKey: number;
}

/**
 * Reference diagram: read odd/animation-guide.md next to this component.
 * One order at a time: its line lights up, its value travels to the box and
 * only then the box changes.
 */
export function StateChangesVisual({ replayKey }: VisualProps) {
  const layout = VISUAL_LAYOUTS["state-changes"];
  const spec = VISUAL_SPECS["state-changes"];
  const story = useVisualStory(spec, replayKey);
  const { time, ambient, timeline } = story;
  const at = (beat: number, offset: number) => timeline.beats[beat]!.start + offset;

  const code = layoutBox(layout, "code");
  const state = layoutBox(layout, "state");
  const value = layoutText(layout, "value");
  const orders = [
    { line: "line1", sent: "100", result: "100", color: colors.accent },
    { line: "line2", sent: "+ 50", result: "150", color: colors.warning },
    { line: "line3", sent: "- 30", result: "120", color: colors.success }
  ];

  return (
    <VisualStoryFrame story={story} label={spec.label}>
      <RevealRect box={code} time={time} ambient={ambient} start={at(0, 0)} end={at(0, 600)} />
      <RevealRect
        box={state}
        stroke={colors.primaryBright}
        time={time}
        ambient={ambient}
        start={at(0, 400)}
        end={at(0, 1000)}
        doneStart={at(4, 600)}
        doneEnd={at(4, 1200)}
      />
      {orders.map((order, index) => (
        <ActiveLine
          key={`active-${order.line}`}
          x={code.x + 6}
          y={layoutText(layout, order.line).y}
          width={code.w - 12}
          time={time}
          start={at(index + 1, 0)}
          end={at(index + 1, 1650)}
        />
      ))}
      {orders.map((order, index) => (
        <LayoutText
          key={order.line}
          layout={layout}
          id={order.line}
          time={time}
          start={at(0, 300 + index * 200)}
        />
      ))}
      <LayoutText layout={layout} id="name" color={colors.primaryBright} time={time} start={at(0, 900)} />
      <ChangingValue
        x={value.x}
        y={value.y}
        fontSize={value.fontSize}
        time={time}
        steps={orders.map((order, index) => ({
          at: at(index + 1, 1150),
          text: order.result,
          color: order.color
        }))}
      />
      {orders.map((order, index) => (
        <MovingToken
          key={`token-${order.line}`}
          text={order.sent}
          width={44}
          color={order.color}
          time={time}
          showAt={at(index + 1, 250)}
          hideAt={at(index + 1, 1050)}
          stops={[
            { at: at(index + 1, 450), x: code.x + code.w - 26, y: layoutText(layout, order.line).y - 4 },
            { at: at(index + 1, 1100), x: value.x, y: value.y - 8 }
          ]}
        />
      ))}
      <HaloRect box={state} time={time} start={at(4, 0)} end={at(4, 500)} color={colors.success} keep />
      <LayoutText layout={layout} id="note" color={colors.textMuted} time={time} start={at(4, 200)} />
    </VisualStoryFrame>
  );
}

export function ParadigmLensesVisual({ replayKey }: VisualProps) {
  const spec = VISUAL_SPECS["paradigm-lenses"];
  const story = useVisualStory(spec, replayKey);
  // Script: odd/tasks/learn-paradigms.md, "paradigm-lenses".
  return <VisualStoryFrame story={story} label={spec.label}>{null}</VisualStoryFrame>;
}

export function StructuredBlocksVisual({ replayKey }: VisualProps) {
  const spec = VISUAL_SPECS["structured-blocks"];
  const story = useVisualStory(spec, replayKey);
  // Script: odd/tasks/learn-paradigms.md, "structured-blocks".
  return <VisualStoryFrame story={story} label={spec.label}>{null}</VisualStoryFrame>;
}

export function ProcedureReuseVisual({ replayKey }: VisualProps) {
  const spec = VISUAL_SPECS["procedure-reuse"];
  const story = useVisualStory(spec, replayKey);
  // Script: odd/tasks/learn-paradigms.md, "procedure-reuse".
  return <VisualStoryFrame story={story} label={spec.label}>{null}</VisualStoryFrame>;
}

export function HowVsWhatVisual({ replayKey }: VisualProps) {
  const spec = VISUAL_SPECS["how-vs-what"];
  const story = useVisualStory(spec, replayKey);
  // Script: odd/tasks/learn-paradigms.md, "how-vs-what".
  return <VisualStoryFrame story={story} label={spec.label}>{null}</VisualStoryFrame>;
}

export function QueryFilterVisual({ replayKey }: VisualProps) {
  const spec = VISUAL_SPECS["query-filter"];
  const story = useVisualStory(spec, replayKey);
  // Script: odd/tasks/learn-paradigms.md, "query-filter".
  return <VisualStoryFrame story={story} label={spec.label}>{null}</VisualStoryFrame>;
}

export function ParadigmMixVisual({ replayKey }: VisualProps) {
  const spec = VISUAL_SPECS["paradigm-mix"];
  const story = useVisualStory(spec, replayKey);
  // Script: odd/tasks/learn-paradigms.md, "paradigm-mix".
  return <VisualStoryFrame story={story} label={spec.label}>{null}</VisualStoryFrame>;
}
