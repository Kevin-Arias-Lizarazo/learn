import React from "react";
import Animated, { useAnimatedProps, type SharedValue } from "react-native-reanimated";
import { Circle, G, Line, Path, Rect } from "react-native-svg";
import { colors } from "../../theme";
import { layoutBox, layoutText, VISUAL_LAYOUTS, type VisualBox, type VisualLayout } from "../../visuals/layout";
import { VISUAL_SPECS } from "../../visuals/specs";
import { ActiveLine, ChangingValue, FlowLine, LayoutText, MovingToken } from "./MotionParts";
import { tokenAt, type TokenStop } from "./motion";
import { useVisualStory, VisualStoryFrame, windowProgress } from "./story";
import { HaloRect, RevealRect } from "./VisualParts";

const AnimatedRect = Animated.createAnimatedComponent(Rect);
const AnimatedLine = Animated.createAnimatedComponent(Line);
const AnimatedPath = Animated.createAnimatedComponent(Path);
const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const AnimatedG = Animated.createAnimatedComponent(G);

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
  const layout = VISUAL_LAYOUTS["paradigm-lenses"];
  const spec = VISUAL_SPECS["paradigm-lenses"];
  const story = useVisualStory(spec, replayKey);
  const { time, ambient, timeline } = story;
  const at = (beat: number, offset: number) => timeline.beats[beat]!.start + offset;

  const problem = layoutBox(layout, "problem");
  const steps = layoutBox(layout, "steps");
  const want = layoutBox(layout, "want");
  const fn = layoutBox(layout, "fn");
  const result = layoutBox(layout, "result");
  const branches = [
    { beat: 1, box: steps, fromX: 110, texts: ["steps1", "steps2", "steps3"] },
    { beat: 2, box: want, fromX: 160, texts: ["want1", "want2", "want3"] },
    { beat: 3, box: fn, fromX: 210, texts: ["fn1", "fn2", "fn3"] }
  ];
  const resultTargets = [140, 160, 180];
  const branchBoxes = [steps, want, fn];

  return (
    <VisualStoryFrame story={story} label={spec.label}>
      <RevealRect box={problem} time={time} ambient={ambient} start={at(0, 0)} end={at(0, 600)} />
      {branches.map((branch) => (
        <RevealRect
          key={`box-${branch.beat}`}
          box={branch.box}
          time={time}
          ambient={ambient}
          start={at(branch.beat, 0)}
          end={at(branch.beat, 500)}
        />
      ))}
      <RevealRect box={result} time={time} ambient={ambient} start={at(4, 0)} end={at(4, 400)} />
      {branches.map((branch) => (
        <FlowLine
          key={`line-${branch.beat}`}
          from={[branch.fromX, problem.y + problem.h + 4]}
          to={[branch.box.x + branch.box.w / 2, branch.box.y - 4]}
          time={time}
          start={at(branch.beat, 0)}
          end={at(branch.beat, 600)}
        />
      ))}
      {branchBoxes.map((box, index) => (
        <FlowLine
          key={`result-${index}`}
          from={[box.x + box.w / 2, box.y + box.h + 4]}
          to={[resultTargets[index]!, result.y - 4]}
          color={colors.success}
          time={time}
          start={at(4, 200)}
          end={at(4, 900)}
        />
      ))}
      <LayoutText layout={layout} id="problem" time={time} start={at(0, 300)} />
      {branches.map((branch) =>
        branch.texts.map((id, index) => (
          <LayoutText
            key={id}
            layout={layout}
            id={id}
            time={time}
            start={at(branch.beat, 500 + index * 250)}
          />
        ))
      )}
      <LayoutText
        layout={layout}
        id="result"
        color={colors.success}
        time={time}
        start={at(4, 1000)}
      />
      <HaloRect
        box={result}
        time={time}
        start={at(4, 1000)}
        end={at(4, 1400)}
        color={colors.success}
        keep
      />
    </VisualStoryFrame>
  );
}

export function StructuredBlocksVisual({ replayKey }: VisualProps) {
  const layout = VISUAL_LAYOUTS["structured-blocks"];
  const spec = VISUAL_SPECS["structured-blocks"];
  const story = useVisualStory(spec, replayKey);
  const { time, ambient, timeline } = story;
  const at = (beat: number, offset: number) => timeline.beats[beat]!.start + offset;

  const seq = layoutBox(layout, "seq");
  const dec = layoutBox(layout, "dec");
  const rep = layoutBox(layout, "rep");
  const boxes = [seq, dec, rep];
  const seqStops: TokenStop[] = [
    { at: at(1, 200), x: 57, y: 66 },
    { at: at(1, 600), x: 57, y: 90 },
    { at: at(1, 1000), x: 57, y: 114 }
  ];
  const decStops: TokenStop[] = [
    { at: at(2, 500), x: 160, y: 74 },
    { at: at(2, 1100), x: 137, y: 116 }
  ];
  const repStops: TokenStop[] = [
    { at: at(3, 200), x: 232, y: 84 },
    { at: at(3, 325), x: 263, y: 84 },
    { at: at(3, 450), x: 294, y: 84 },
    { at: at(3, 575), x: 263, y: 122 },
    { at: at(3, 700), x: 232, y: 84 },
    { at: at(3, 825), x: 263, y: 84 },
    { at: at(3, 950), x: 294, y: 84 },
    { at: at(3, 1075), x: 263, y: 122 },
    { at: at(3, 1200), x: 232, y: 84 },
    { at: at(3, 1600), x: 263, y: 130 }
  ];

  return (
    <VisualStoryFrame story={story} label={spec.label}>
      <RevealRect box={seq} time={time} ambient={ambient} start={at(0, 0)} end={at(0, 600)} />
      <RevealRect box={dec} time={time} ambient={ambient} start={at(0, 180)} end={at(0, 780)} />
      <RevealRect box={rep} time={time} ambient={ambient} start={at(0, 360)} end={at(0, 960)} />
      <SeqDrawing
        time={time}
        appearStart={at(1, 0)}
        fills={[at(1, 200), at(1, 600), at(1, 1000)]}
      />
      <DecDrawing
        time={time}
        appearStart={at(2, 0)}
        decisionAt={at(2, 200)}
        successAt={at(2, 1100)}
        dimAt={at(2, 1100)}
      />
      <RepDrawing
        time={time}
        appearStart={at(3, 0)}
        peak1={at(3, 325)}
        peak2={at(3, 825)}
        successAt={at(3, 1200)}
      />
      <LayoutText layout={layout} id="seq" time={time} start={at(0, 300)} />
      <LayoutText layout={layout} id="dec" time={time} start={at(0, 480)} />
      <LayoutText layout={layout} id="rep" time={time} start={at(0, 660)} />
      <LayoutText layout={layout} id="note" color={colors.textMuted} time={time} start={at(4, 200)} />
      <TokenDot stops={seqStops} time={time} showAt={at(1, 0)} />
      <TokenDot stops={decStops} time={time} showAt={at(2, 250)} />
      <TokenDot stops={repStops} time={time} showAt={at(3, 0)} />
      {boxes.map((box) => (
        <HaloRect
          key={box.id}
          box={box}
          time={time}
          start={at(4, 0)}
          end={at(4, 500)}
          color={colors.success}
          keep
        />
      ))}
    </VisualStoryFrame>
  );
}

export function ProcedureReuseVisual({ replayKey }: VisualProps) {
  const layout = VISUAL_LAYOUTS["procedure-reuse"];
  const spec = VISUAL_SPECS["procedure-reuse"];
  const story = useVisualStory(spec, replayKey);
  const { time, ambient, timeline } = story;
  const at = (beat: number, offset: number) => timeline.beats[beat]!.start + offset;

  const main = layoutBox(layout, "main");
  const fn = layoutBox(layout, "fn");
  const screen = layoutBox(layout, "screen");
  const calls = [
    { beat: 1, line: "call1", text: "Ana", color: colors.accent },
    { beat: 3, line: "call2", text: "Leo", color: colors.warning }
  ];
  const returns = [
    { beat: 2, text: "Hola, Ana", out: "out1" },
    { beat: 4, text: "Hola, Leo", out: "out2" }
  ];

  return (
    <VisualStoryFrame story={story} label={spec.label}>
      <RevealRect box={main} time={time} ambient={ambient} start={at(0, 0)} end={at(0, 600)} />
      <RevealRect box={fn} time={time} ambient={ambient} start={at(0, 180)} end={at(0, 780)} />
      <RevealRect box={screen} time={time} ambient={ambient} start={at(0, 360)} end={at(0, 960)} />
      {calls.map((call) => (
        <ProcedureCallMarks
          key={`marks-${call.beat}`}
          layout={layout}
          main={main}
          fn={fn}
          call={call}
          time={time}
          at={at}
        />
      ))}
      <LayoutText layout={layout} id="call1" time={time} start={at(0, 300)} />
      <LayoutText layout={layout} id="call2" time={time} start={at(0, 500)} />
      <LayoutText layout={layout} id="fn" time={time} start={at(0, 480)} />
      <LayoutText layout={layout} id="once" time={time} start={at(0, 680)} />
      {returns.map((item) => (
        <LayoutText
          key={item.out}
          layout={layout}
          id={item.out}
          time={time}
          start={at(item.beat, 850)}
        />
      ))}
      <LayoutText layout={layout} id="note" color={colors.textMuted} time={time} start={at(4, 200)} />
      {calls.map((call) => (
        <ProcedureCallToken
          key={`token-${call.beat}`}
          layout={layout}
          main={main}
          fn={fn}
          call={call}
          time={time}
          at={at}
        />
      ))}
      {returns.map((item) => (
        <ProcedureReturnToken
          key={`return-${item.out}`}
          layout={layout}
          fn={fn}
          item={item}
          time={time}
          at={at}
        />
      ))}
      <HaloRect
        box={fn}
        time={time}
        start={at(4, 1000)}
        end={at(4, 1400)}
        color={colors.success}
        keep
      />
    </VisualStoryFrame>
  );
}

export function HowVsWhatVisual({ replayKey }: VisualProps) {
  const layout = VISUAL_LAYOUTS["how-vs-what"];
  const spec = VISUAL_SPECS["how-vs-what"];
  const story = useVisualStory(spec, replayKey);
  const { time, ambient, timeline } = story;
  const at = (beat: number, offset: number) => timeline.beats[beat]!.start + offset;

  const how = layoutBox(layout, "how");
  const what = layoutBox(layout, "what");
  const result = layoutBox(layout, "result");
  const howLines = [
    { id: "how1", at: 200 },
    { id: "how2", at: 750 },
    { id: "how3", at: 1300 }
  ];

  return (
    <VisualStoryFrame story={story} label={spec.label}>
      <RevealRect box={how} time={time} ambient={ambient} start={at(0, 0)} end={at(0, 600)} />
      <RevealRect box={what} time={time} ambient={ambient} start={at(0, 180)} end={at(0, 780)} />
      <RevealRect box={result} time={time} ambient={ambient} start={at(3, 0)} end={at(3, 400)} />
      {howLines.map((line) => (
        <ActiveLine
          key={`active-${line.id}`}
          x={how.x + 6}
          y={layoutText(layout, line.id).y}
          width={how.w - 12}
          time={time}
          start={at(1, line.at)}
          end={at(1, line.at + 500)}
        />
      ))}
      <HaloRect box={what} time={time} start={at(2, 0)} end={at(2, 900)} />
      <FlowLine
        from={[how.x + how.w / 2, how.y + how.h + 4]}
        to={[140, result.y - 4]}
        color={colors.success}
        time={time}
        start={at(3, 200)}
        end={at(3, 900)}
      />
      <FlowLine
        from={[what.x + what.w / 2, what.y + what.h + 4]}
        to={[180, result.y - 4]}
        color={colors.success}
        time={time}
        start={at(3, 200)}
        end={at(3, 900)}
      />
      <LayoutText layout={layout} id="howTitle" time={time} start={at(0, 300)} />
      <LayoutText layout={layout} id="whatTitle" time={time} start={at(0, 480)} />
      {howLines.map((line) => (
        <LayoutText
          key={line.id}
          layout={layout}
          id={line.id}
          time={time}
          start={at(1, line.at)}
        />
      ))}
      <LayoutText layout={layout} id="what1" time={time} start={at(2, 300)} />
      <LayoutText layout={layout} id="what2" time={time} start={at(2, 300)} />
      <LayoutText layout={layout} id="result" time={time} start={at(3, 1000)} />
      <HaloRect
        box={result}
        time={time}
        start={at(3, 1000)}
        end={at(3, 1400)}
        color={colors.success}
        keep
      />
    </VisualStoryFrame>
  );
}

export function QueryFilterVisual({ replayKey }: VisualProps) {
  const layout = VISUAL_LAYOUTS["query-filter"];
  const spec = VISUAL_SPECS["query-filter"];
  const story = useVisualStory(spec, replayKey);
  const { time, ambient, timeline } = story;
  const at = (beat: number, offset: number) => timeline.beats[beat]!.start + offset;

  const query = layoutBox(layout, "query");
  const row1 = layoutBox(layout, "row1");
  const row2 = layoutBox(layout, "row2");
  const row3 = layoutBox(layout, "row3");
  const out1 = layoutBox(layout, "out1");
  const out2 = layoutBox(layout, "out2");
  const rows = [
    { index: 0, name: "name1", grade: "grade1" },
    { index: 1, name: "name2", grade: "grade2" },
    { index: 2, name: "name3", grade: "grade3" }
  ];
  const passes = [
    { beat: 2, row: row1, token: "Ana", out: out1, outId: "out1" },
    { beat: 4, row: row3, token: "Leo", out: out2, outId: "out2" }
  ];
  const dimStart = at(3, 600);
  const dimEnd = at(3, 1100);

  return (
    <VisualStoryFrame story={story} label={spec.label}>
      <RevealRect box={query} time={time} ambient={ambient} start={at(1, 0)} end={at(1, 600)} />
      <RevealRect box={row1} time={time} ambient={ambient} start={at(0, 0)} end={at(0, 600)} />
      <DimGroup time={time} dimStart={dimStart} dimEnd={dimEnd}>
        <RevealRect box={row2} time={time} ambient={ambient} start={at(0, 200)} end={at(0, 800)} />
      </DimGroup>
      <RevealRect box={row3} time={time} ambient={ambient} start={at(0, 400)} end={at(0, 1000)} />
      {passes.map((pass) => (
        <RevealRect
          key={`out-${pass.outId}`}
          box={pass.out}
          time={time}
          ambient={ambient}
          start={at(pass.beat, 700)}
          end={at(pass.beat, 1100)}
        />
      ))}
      {rows.map((row) => (
        <QueryRowBar key={`bar-${row.grade}`} layout={layout} gradeId={row.grade} time={time} at={at} />
      ))}
      <HaloRect box={row1} time={time} start={at(2, 0)} end={at(2, 900)} color={colors.success} />
      <HaloRect box={row2} time={time} start={at(3, 0)} end={at(3, 900)} color={colors.danger} />
      <HaloRect box={row3} time={time} start={at(4, 0)} end={at(4, 900)} color={colors.success} />
      {rows.map((row) => (
        <QueryRowTexts
          key={`text-${row.index}`}
          layout={layout}
          row={row}
          time={time}
          at={at}
          dimStart={dimStart}
          dimEnd={dimEnd}
        />
      ))}
      <LayoutText layout={layout} id="query" time={time} start={at(1, 300)} />
      {passes.map((pass) => (
        <LayoutText key={`outText-${pass.outId}`} layout={layout} id={pass.outId} time={time} start={at(pass.beat, 1150)} />
      ))}
      <LayoutText layout={layout} id="note" color={colors.textMuted} time={time} start={at(3, 900)} />
      {passes.map((pass) => (
        <QueryPassToken key={`token-${pass.outId}`} pass={pass} time={time} at={at} />
      ))}
    </VisualStoryFrame>
  );
}

export function ParadigmMixVisual({ replayKey }: VisualProps) {
  const layout = VISUAL_LAYOUTS["paradigm-mix"];
  const spec = VISUAL_SPECS["paradigm-mix"];
  const story = useVisualStory(spec, replayKey);
  const { time, ambient, timeline } = story;
  const at = (beat: number, offset: number) => timeline.beats[beat]!.start + offset;

  const app = layoutBox(layout, "app");
  const screen = layoutBox(layout, "screen");
  const cart = layoutBox(layout, "cart");
  const total = layoutBox(layout, "total");
  const data = layoutBox(layout, "data");
  const parts = [
    { beat: 1, from: 0, box: screen, title: "screen1", note: "screen2", noteColor: colors.accent },
    { beat: 2, from: 0, box: cart, title: "cart1", note: "cart2", noteColor: colors.primaryBright },
    { beat: 3, from: 0, box: total, title: "total1", note: "total2", noteColor: colors.warning },
    { beat: 3, from: 1000, box: data, title: "data1", note: "data2", noteColor: colors.success }
  ];

  return (
    <VisualStoryFrame story={story} label={spec.label}>
      <RevealRect box={app} time={time} ambient={ambient} start={at(0, 0)} end={at(0, 600)} />
      {parts.map((part) => (
        <RevealRect
          key={`box-${part.note}`}
          box={part.box}
          time={time}
          ambient={ambient}
          start={at(part.beat, part.from)}
          end={at(part.beat, part.from + 400)}
        />
      ))}
      {parts.map((part) => (
        <HaloRect
          key={`light-${part.note}`}
          box={part.box}
          time={time}
          start={at(part.beat, part.from)}
          end={at(part.beat, part.from + 900)}
        />
      ))}
      <LayoutText layout={layout} id="app" time={time} start={at(0, 300)} />
      {parts.map((part) => (
        <React.Fragment key={`texts-${part.note}`}>
          <LayoutText
            layout={layout}
            id={part.title}
            time={time}
            start={at(part.beat, part.from + 300)}
          />
          <LayoutText
            layout={layout}
            id={part.note}
            color={part.noteColor}
            time={time}
            start={at(part.beat, part.from + 600)}
          />
        </React.Fragment>
      ))}
      <LayoutText layout={layout} id="note" color={colors.textMuted} time={time} start={at(4, 200)} />
      <HaloRect
        box={app}
        time={time}
        start={at(4, 0)}
        end={at(4, 500)}
        color={colors.success}
        keep
      />
    </VisualStoryFrame>
  );
}

const REP_LOOP_PATH = "M 294 84 C 273.333 134.667 252.667 134.667 232 84";
const REP_LOOP_END_ANGLE = Math.atan2(84 - 134.667, 232 - 252.667);
const REP_LOOP_HEAD = [-2.6, 2.6].map((turn) => [
  232 + 7 * Math.cos(REP_LOOP_END_ANGLE + turn),
  84 + 7 * Math.sin(REP_LOOP_END_ANGLE + turn)
]);
const REP_ARROW_PATH = `M ${REP_LOOP_HEAD[0]![0]} ${REP_LOOP_HEAD[0]![1]} L 232 84 L ${REP_LOOP_HEAD[1]![0]} ${REP_LOOP_HEAD[1]![1]}`;

function TokenDot({
  stops,
  time,
  showAt,
  color = colors.accent
}: {
  stops: readonly TokenStop[];
  time: SharedValue<number>;
  showAt: number;
  color?: string;
}) {
  const props = useAnimatedProps(() => {
    const position = tokenAt(time.value, stops);
    return {
      cx: position.x,
      cy: position.y,
      opacity: windowProgress(time.value, showAt, showAt + 220)
    };
  });
  return <AnimatedCircle r={5} fill={color} animatedProps={props} />;
}

function DrawingRect({
  x,
  y,
  width,
  height,
  rx = 4,
  time,
  appearStart,
  dimStart = 999999,
  dimEnd = 999999
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  rx?: number;
  time: SharedValue<number>;
  appearStart: number;
  dimStart?: number;
  dimEnd?: number;
}) {
  const props = useAnimatedProps(() => {
    const appear = windowProgress(time.value, appearStart, appearStart + 200);
    const dim = 1 - 0.65 * windowProgress(time.value, dimStart, dimEnd);
    return { opacity: appear * dim };
  });
  return (
    <AnimatedRect
      x={x}
      y={y}
      width={width}
      height={height}
      rx={rx}
      fill={colors.surfaceSoft}
      stroke={colors.border}
      strokeWidth={1.5}
      animatedProps={props}
    />
  );
}

function OverlayRect({
  x,
  y,
  width,
  height,
  rx = 4,
  time,
  start,
  end,
  color
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  rx?: number;
  time: SharedValue<number>;
  start: number;
  end: number;
  color: string;
}) {
  const props = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, start, end)
  }));
  return (
    <AnimatedRect
      x={x}
      y={y}
      width={width}
      height={height}
      rx={rx}
      fill={color}
      animatedProps={props}
    />
  );
}

function SeqDrawing({
  time,
  appearStart,
  fills
}: {
  time: SharedValue<number>;
  appearStart: number;
  fills: readonly number[];
}) {
  const lineProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, appearStart, appearStart + 200)
  }));
  const cellY = [60, 84, 108];
  return (
    <>
      <AnimatedLine
        x1={57}
        y1={72}
        x2={57}
        y2={84}
        stroke={colors.border}
        strokeWidth={1.5}
        animatedProps={lineProps}
      />
      <AnimatedLine
        x1={57}
        y1={96}
        x2={57}
        y2={108}
        stroke={colors.border}
        strokeWidth={1.5}
        animatedProps={lineProps}
      />
      {cellY.map((y, index) => (
        <React.Fragment key={y}>
          <DrawingRect x={30} y={y} width={54} height={12} time={time} appearStart={appearStart} />
          <OverlayRect
            x={30}
            y={y}
            width={54}
            height={12}
            time={time}
            start={fills[index]!}
            end={fills[index]! + 200}
            color={colors.success}
          />
        </React.Fragment>
      ))}
    </>
  );
}

function DecDrawing({
  time,
  appearStart,
  decisionAt,
  successAt,
  dimAt
}: {
  time: SharedValue<number>;
  appearStart: number;
  decisionAt: number;
  successAt: number;
  dimAt: number;
}) {
  const appearProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, appearStart, appearStart + 200)
  }));
  const warningProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, decisionAt, decisionAt + 200)
  }));
  const rhombus = "M 147 74 L 160 64 L 173 74 L 160 84 Z";
  return (
    <>
      <AnimatedPath
        d={rhombus}
        fill={colors.surfaceSoft}
        stroke={colors.border}
        strokeWidth={1.5}
        animatedProps={appearProps}
      />
      <AnimatedPath d={rhombus} fill={colors.warning} animatedProps={warningProps} />
      <AnimatedLine
        x1={160}
        y1={88}
        x2={137}
        y2={106}
        stroke={colors.border}
        strokeWidth={1.5}
        animatedProps={appearProps}
      />
      <AnimatedLine
        x1={160}
        y1={88}
        x2={183}
        y2={106}
        stroke={colors.border}
        strokeWidth={1.5}
        animatedProps={appearProps}
      />
      <DrawingRect x={120} y={110} width={34} height={12} time={time} appearStart={appearStart} />
      <OverlayRect
        x={120}
        y={110}
        width={34}
        height={12}
        time={time}
        start={successAt}
        end={successAt + 200}
        color={colors.success}
      />
      <DrawingRect
        x={166}
        y={110}
        width={34}
        height={12}
        time={time}
        appearStart={appearStart}
        dimStart={dimAt}
        dimEnd={dimAt + 250}
      />
    </>
  );
}

function RepDrawing({
  time,
  appearStart,
  peak1,
  peak2,
  successAt
}: {
  time: SharedValue<number>;
  appearStart: number;
  peak1: number;
  peak2: number;
  successAt: number;
}) {
  const arrowProps = useAnimatedProps(() => ({
    opacity: windowProgress(time.value, appearStart, appearStart + 200)
  }));
  const warningProps = useAnimatedProps(() => {
    const first = windowProgress(time.value, peak1 - 125, peak1 + 125);
    const second = windowProgress(time.value, peak2 - 125, peak2 + 125);
    const firstPulse = first > 0 && first < 1 ? Math.sin(first * Math.PI) : 0;
    const secondPulse = second > 0 && second < 1 ? Math.sin(second * Math.PI) : 0;
    return { opacity: Math.max(firstPulse, secondPulse) };
  });
  return (
    <>
      <AnimatedPath
        d={REP_LOOP_PATH}
        fill="none"
        stroke={colors.border}
        strokeWidth={1.5}
        strokeLinecap="round"
        animatedProps={arrowProps}
      />
      <AnimatedPath
        d={REP_ARROW_PATH}
        fill="none"
        stroke={colors.border}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        animatedProps={arrowProps}
      />
      <DrawingRect x={236} y={78} width={54} height={12} time={time} appearStart={appearStart} />
      <AnimatedRect
        x={236}
        y={78}
        width={54}
        height={12}
        rx={4}
        fill={colors.warning}
        animatedProps={warningProps}
      />
      <OverlayRect
        x={236}
        y={78}
        width={54}
        height={12}
        time={time}
        start={successAt}
        end={successAt + 300}
        color={colors.success}
      />
    </>
  );
}

function DimGroup({
  time,
  dimStart,
  dimEnd,
  children
}: {
  time: SharedValue<number>;
  dimStart: number;
  dimEnd: number;
  children: React.ReactNode;
}) {
  const props = useAnimatedProps(() => ({
    opacity: 1 - 0.65 * windowProgress(time.value, dimStart, dimEnd)
  }));
  return <AnimatedG animatedProps={props}>{children}</AnimatedG>;
}

type BeatAt = (beat: number, offset: number) => number;

interface ProcedureCall {
  beat: number;
  line: string;
  text: string;
  color: string;
}

interface ProcedureReturn {
  beat: number;
  text: string;
  out: string;
}

interface QueryRow {
  index: number;
  name: string;
  grade: string;
}

interface QueryPass {
  beat: number;
  row: VisualBox;
  token: string;
  out: VisualBox;
  outId: string;
}

function ProcedureCallMarks({
  layout,
  main,
  fn,
  call,
  time,
  at
}: {
  layout: VisualLayout;
  main: VisualBox;
  fn: VisualBox;
  call: ProcedureCall;
  time: SharedValue<number>;
  at: BeatAt;
}) {
  return (
    <>
      <HaloRect
        box={fn}
        time={time}
        start={at(call.beat, 1100)}
        end={at(call.beat, 1800)}
      />
      <ActiveLine
        x={main.x + 6}
        y={layoutText(layout, call.line).y}
        width={main.w - 12}
        time={time}
        start={at(call.beat, 0)}
        end={at(call.beat, 1700)}
      />
    </>
  );
}

function ProcedureCallToken({
  layout,
  main,
  fn,
  call,
  time,
  at
}: {
  layout: VisualLayout;
  main: VisualBox;
  fn: VisualBox;
  call: ProcedureCall;
  time: SharedValue<number>;
  at: BeatAt;
}) {
  const lineY = layoutText(layout, call.line).y;
  return (
    <MovingToken
      text={call.text}
      width={36}
      color={call.color}
      time={time}
      showAt={at(call.beat, 250)}
      hideAt={at(call.beat, 1100)}
      stops={[
        { at: at(call.beat, 450), x: main.x + main.w - 8, y: lineY },
        {
          at: at(call.beat, 1150),
          x: fn.x,
          y: fn.y + fn.h / 2
        }
      ]}
    />
  );
}

function ProcedureReturnToken({
  layout,
  fn,
  item,
  time,
  at
}: {
  layout: VisualLayout;
  fn: VisualBox;
  item: ProcedureReturn;
  time: SharedValue<number>;
  at: BeatAt;
}) {
  const outText = layoutText(layout, item.out);
  return (
    <MovingToken
      text={item.text}
      width={62}
      color={colors.success}
      time={time}
      showAt={at(item.beat, 0)}
      hideAt={at(item.beat, 800)}
      stops={[
        { at: at(item.beat, 200), x: fn.x + fn.w - 8, y: outText.y },
        { at: at(item.beat, 850), x: outText.x, y: outText.y }
      ]}
    />
  );
}

function QueryRowBar({
  layout,
  gradeId,
  time,
  at
}: {
  layout: VisualLayout;
  gradeId: string;
  time: SharedValue<number>;
  at: BeatAt;
}) {
  const grade = layoutText(layout, gradeId);
  return (
    <ActiveLine
      x={grade.x - 12}
      y={grade.y}
      width={24}
      time={time}
      start={at(1, 700)}
      end={at(1, 1500)}
    />
  );
}

function QueryRowTexts({
  layout,
  row,
  time,
  at,
  dimStart,
  dimEnd
}: {
  layout: VisualLayout;
  row: QueryRow;
  time: SharedValue<number>;
  at: BeatAt;
  dimStart: number;
  dimEnd: number;
}) {
  const start = at(0, 300 + row.index * 200);
  if (row.index === 1) {
    return (
      <DimGroup time={time} dimStart={dimStart} dimEnd={dimEnd}>
        <LayoutText layout={layout} id={row.name} time={time} start={start} />
        <LayoutText layout={layout} id={row.grade} time={time} start={start} />
      </DimGroup>
    );
  }
  return (
    <>
      <LayoutText layout={layout} id={row.name} time={time} start={start} />
      <LayoutText layout={layout} id={row.grade} time={time} start={start} />
    </>
  );
}

function QueryPassToken({
  pass,
  time,
  at
}: {
  pass: QueryPass;
  time: SharedValue<number>;
  at: BeatAt;
}) {
  return (
    <MovingToken
      text={pass.token}
      width={40}
      color={colors.success}
      time={time}
      showAt={at(pass.beat, 250)}
      hideAt={at(pass.beat, 1100)}
      stops={[
        {
          at: at(pass.beat, 450),
          x: pass.row.x + pass.row.w,
          y: pass.row.y + pass.row.h / 2
        },
        {
          at: at(pass.beat, 1150),
          x: pass.out.x + pass.out.w / 2,
          y: pass.out.y + pass.out.h / 2
        }
      ]}
    />
  );
}
