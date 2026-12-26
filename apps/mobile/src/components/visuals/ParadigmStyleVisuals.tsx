import React from "react";
import Animated, { useAnimatedProps, type SharedValue } from "react-native-reanimated";
import { Circle, Line } from "react-native-svg";
import { colors } from "../../theme";
import { layoutBox, layoutText, VISUAL_LAYOUTS } from "../../visuals/layout";
import { VISUAL_SPECS } from "../../visuals/specs";
import { ActiveLine, ChangingValue, FlowLine, LayoutText, MovingToken } from "./MotionParts";
import { useVisualStory, VisualStoryFrame, windowProgress } from "./story";
import { HaloRect, RevealRect } from "./VisualParts";

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

function TouchRing({
  cx,
  cy,
  time,
  start,
  end
}: {
  cx: number;
  cy: number;
  time: SharedValue<number>;
  start: number;
  end: number;
}) {
  const props = useAnimatedProps(() => {
    const p = windowProgress(time.value, start, end);
    return { r: 6 + 14 * p, opacity: p > 0 ? 0.9 * (1 - p) : 0 };
  });
  return <AnimatedCircle cx={cx} cy={cy} fill={colors.accent} animatedProps={props} />;
}

interface VisualProps {
  replayKey: number;
}

export function ObjectMessageVisual({ replayKey }: VisualProps) {
  const layout = VISUAL_LAYOUTS["object-message"];
  const spec = VISUAL_SPECS["object-message"];
  const story = useVisualStory(spec, replayKey);
  const { time, ambient, timeline } = story;
  const at = (beat: number, offset: number) => timeline.beats[beat]!.start + offset;

  const object = layoutBox(layout, "object");
  const data = layoutBox(layout, "data");
  const action = layoutBox(layout, "action");
  const value = layoutText(layout, "value");

  return (
    <VisualStoryFrame story={story} label={spec.label}>
      <RevealRect box={object} time={time} ambient={ambient} start={at(0, 0)} end={at(0, 500)} />
      <RevealRect box={data} time={time} ambient={ambient} start={at(0, 400)} end={at(0, 800)} />
      <RevealRect box={action} time={time} ambient={ambient} start={at(0, 700)} end={at(0, 1100)} />
      <HaloRect box={action} time={time} start={at(2, 0)} end={at(2, 1500)} color={colors.warning} />
      <FlowLine
        from={[action.x + action.w / 2, action.y - 4]}
        to={[data.x + data.w / 2, data.y + data.h + 4]}
        color={colors.success}
        time={time}
        start={at(3, 0)}
        end={at(3, 450)}
      />
      <LayoutText layout={layout} id="title" time={time} start={at(0, 300)} />
      <LayoutText layout={layout} id="dataName" time={time} start={at(0, 700)} />
      <LayoutText layout={layout} id="action" time={time} start={at(0, 1000)} />
      <LayoutText layout={layout} id="message" time={time} start={at(1, 0)} />
      <LayoutText layout={layout} id="note" color={colors.textMuted} time={time} start={at(3, 200)} />
      <ChangingValue
        x={value.x}
        y={value.y}
        fontSize={value.fontSize}
        time={time}
        steps={[
          { at: at(0, 900), text: "100" },
          { at: at(3, 500), text: "150", color: colors.success }
        ]}
      />
      <MovingToken
        text="depositar(50)"
        width={90}
        color={colors.accent}
        time={time}
        showAt={at(1, 250)}
        hideAt={at(1, 1450)}
        stops={[
          { at: at(1, 300), x: 64, y: 60 },
          { at: at(1, 700), x: 64, y: 60 },
          { at: at(1, 1500), x: action.x + 20, y: action.y + action.h / 2 }
        ]}
      />
      <HaloRect box={data} time={time} start={at(3, 600)} end={at(3, 1100)} color={colors.success} keep />
    </VisualStoryFrame>
  );
}

export function ObjectsCollaborateVisual({ replayKey }: VisualProps) {
  const layout = VISUAL_LAYOUTS["objects-collaborate"];
  const spec = VISUAL_SPECS["objects-collaborate"];
  const story = useVisualStory(spec, replayKey);
  const { time, ambient, timeline } = story;
  const at = (beat: number, offset: number) => timeline.beats[beat]!.start + offset;

  const order = layoutBox(layout, "order");
  const account = layoutBox(layout, "account");
  const orderValue = layoutText(layout, "orderValue");
  const accountValue = layoutText(layout, "accountValue");

  return (
    <VisualStoryFrame story={story} label={spec.label}>
      <RevealRect box={order} time={time} ambient={ambient} start={at(0, 0)} end={at(0, 450)} />
      <RevealRect box={account} time={time} ambient={ambient} start={at(0, 200)} end={at(0, 650)} />
      <HaloRect box={order} time={time} start={at(1, 0)} end={at(1, 500)} />
      <HaloRect box={account} time={time} start={at(2, 0)} end={at(2, 900)} color={colors.warning} />
      <LayoutText layout={layout} id="orderTitle" time={time} start={at(0, 300)} />
      <LayoutText layout={layout} id="orderLabel" time={time} start={at(0, 300)} />
      <LayoutText layout={layout} id="accountTitle" time={time} start={at(0, 500)} />
      <LayoutText layout={layout} id="accountLabel" time={time} start={at(0, 500)} />
      <LayoutText layout={layout} id="note" color={colors.textMuted} time={time} start={at(4, 200)} />
      <ChangingValue
        x={orderValue.x}
        y={orderValue.y}
        fontSize={orderValue.fontSize}
        time={time}
        steps={[
          { at: at(0, 300), text: "pendiente", color: colors.warning },
          { at: at(4, 200), text: "pagado", color: colors.success }
        ]}
      />
      <ChangingValue
        x={accountValue.x}
        y={accountValue.y}
        fontSize={accountValue.fontSize}
        time={time}
        steps={[
          { at: at(0, 500), text: "100" },
          { at: at(2, 600), text: "70" }
        ]}
      />
      <MovingToken
        text="pagar(30)"
        width={66}
        color={colors.accent}
        time={time}
        showAt={at(1, 250)}
        hideAt={at(1, 1150)}
        stops={[
          { at: at(1, 300), x: order.x + order.w - 10, y: 68 },
          { at: at(1, 1200), x: account.x + 10, y: 68 }
        ]}
      />
      <MovingToken
        text="listo"
        width={44}
        color={colors.success}
        time={time}
        showAt={at(3, 0)}
        hideAt={at(3, 950)}
        stops={[
          { at: at(3, 200), x: account.x + 10, y: 100 },
          { at: at(3, 1000), x: order.x + order.w - 10, y: 100 }
        ]}
      />
      <HaloRect box={order} time={time} start={at(4, 300)} end={at(4, 800)} color={colors.success} keep />
    </VisualStoryFrame>
  );
}

export function PureFunctionVisual({ replayKey }: VisualProps) {
  const layout = VISUAL_LAYOUTS["pure-function"];
  const spec = VISUAL_SPECS["pure-function"];
  const story = useVisualStory(spec, replayKey);
  const { time, ambient, timeline } = story;
  const at = (beat: number, offset: number) => timeline.beats[beat]!.start + offset;

  const machine = layoutBox(layout, "machine");
  // The pill enters by the left edge and leaves by the right one, never over the name.
  const entryX = machine.x - 3;
  const exitX = machine.x + machine.w + 3;
  const centreY = machine.y + machine.h / 2;

  return (
    <VisualStoryFrame story={story} label={spec.label}>
      <RevealRect box={machine} time={time} ambient={ambient} start={at(0, 0)} end={at(0, 500)} />
      <HaloRect box={machine} time={time} start={at(1, 800)} end={at(1, 1300)} />
      <HaloRect box={machine} time={time} start={at(3, 0)} end={at(3, 500)} />
      <LayoutText layout={layout} id="machine" time={time} start={at(0, 300)} />
      <LayoutText layout={layout} id="first" time={time} start={at(1, 1900)} />
      <LayoutText layout={layout} id="second" time={time} start={at(3, 1000)} />
      <LayoutText layout={layout} id="note" color={colors.textMuted} time={time} start={at(3, 1300)} />
      <MovingToken
        text="4"
        width={30}
        color={colors.accent}
        time={time}
        showAt={at(1, 0)}
        hideAt={at(1, 800)}
        stops={[
          { at: at(1, 200), x: 40, y: 66 },
          { at: at(1, 850), x: entryX, y: centreY }
        ]}
      />
      <MovingToken
        text="8"
        width={30}
        color={colors.success}
        time={time}
        showAt={at(1, 1000)}
        hideAt={at(2, 0)}
        stops={[
          { at: at(1, 1200), x: exitX, y: centreY },
          { at: at(1, 1850), x: 280, y: 66 }
        ]}
      />
      <MovingToken
        text="4"
        width={30}
        color={colors.accent}
        time={time}
        showAt={at(2, 200)}
        hideAt={at(2, 1230)}
        stops={[
          { at: at(2, 200), x: 40, y: 66 },
          { at: at(2, 900), x: 40, y: 66 },
          { at: at(2, 1300), x: entryX, y: centreY }
        ]}
      />
      <MovingToken
        text="8"
        width={30}
        color={colors.success}
        time={time}
        showAt={at(3, 300)}
        stops={[
          { at: at(3, 300), x: exitX, y: centreY },
          { at: at(3, 950), x: 280, y: 66 }
        ]}
      />
    </VisualStoryFrame>
  );
}

export function FunctionPipelineVisual({ replayKey }: VisualProps) {
  const layout = VISUAL_LAYOUTS["function-pipeline"];
  const spec = VISUAL_SPECS["function-pipeline"];
  const story = useVisualStory(spec, replayKey);
  const { time, ambient, timeline } = story;
  const at = (beat: number, offset: number) => timeline.beats[beat]!.start + offset;

  const centre = (id: string) => {
    const box = layoutBox(layout, id);
    return { x: box.x + box.w / 2, y: box.y + box.h / 2 };
  };
  const list = ["a1", "a2", "a3", "a4"];
  const firstPass = [
    { text: "2", from: "a2", to: "b2" },
    { text: "4", from: "a4", to: "b4" }
  ];
  const secondPass = [
    { text: "2", from: "b2", to: "c2" },
    { text: "4", from: "b4", to: "c4" }
  ];
  const toSum = [
    { text: "4", from: "c2" },
    { text: "8", from: "c4" }
  ];
  const sum = centre("sum");

  return (
    <VisualStoryFrame story={story} label={spec.label}>
      {list.map((id, index) => (
        <RevealRect key={`box-${id}`} box={layoutBox(layout, id)} time={time} ambient={ambient} start={at(0, 180 + index * 180)} end={at(0, 580 + index * 180)} />
      ))}
      {["b2", "b4"].map((id) => (
        <RevealRect key={id} box={layoutBox(layout, id)} time={time} ambient={ambient} start={at(1, 700)} end={at(1, 1100)} />
      ))}
      {["c2", "c4"].map((id) => (
        <RevealRect key={id} box={layoutBox(layout, id)} time={time} ambient={ambient} start={at(2, 700)} end={at(2, 1100)} />
      ))}
      <RevealRect box={layoutBox(layout, "sum")} time={time} ambient={ambient} start={at(3, 600)} end={at(3, 1000)} />
      {["a1", "a3"].map((id) => (
        <HaloRect key={`danger-${id}`} box={layoutBox(layout, id)} time={time} start={at(1, 0)} end={at(1, 700)} color={colors.danger} />
      ))}
      {["la", "lb", "lc", "ls"].map((id, index) => (
        <LayoutText key={id} layout={layout} id={id} time={time} start={at(index, 0)} />
      ))}
      {list.map((id, index) => (
        <LayoutText key={`value-${id}`} layout={layout} id={id} time={time} start={at(0, 480 + index * 180)} />
      ))}
      {["b2", "b4"].map((id) => (
        <LayoutText key={`value-${id}`} layout={layout} id={id} time={time} start={at(1, 1200)} />
      ))}
      {["c2", "c4"].map((id) => (
        <LayoutText key={`value-${id}`} layout={layout} id={id} color={colors.warning} time={time} start={at(2, 1200)} />
      ))}
      <LayoutText layout={layout} id="sum" color={colors.success} time={time} start={at(3, 1050)} />
      {firstPass.map(({ text, from, to }) => (
        <MovingToken key={`token-${from}`} text={text} width={30} color={colors.accent} time={time} showAt={at(1, 250)} hideAt={at(1, 1150)} stops={[{ at: at(1, 500), ...centre(from) }, { at: at(1, 1200), ...centre(to) }]} />
      ))}
      {secondPass.map(({ text, from, to }) => (
        <MovingToken key={`token-${from}`} text={text} width={30} color={colors.accent} time={time} showAt={at(2, 250)} hideAt={at(2, 1150)} stops={[{ at: at(2, 500), ...centre(from) }, { at: at(2, 1200), ...centre(to) }]} />
      ))}
      {toSum.map(({ text, from }) => (
        <MovingToken key={`token-${from}`} text={text} width={30} color={colors.accent} time={time} showAt={at(3, 0)} hideAt={at(3, 1000)} stops={[{ at: at(3, 300), ...centre(from) }, { at: at(3, 1050), x: sum.x, y: sum.y }]} />
      ))}
      {list.map((id) => (
        <HaloRect key={`keep-${id}`} box={layoutBox(layout, id)} time={time} start={at(4, 100)} end={at(4, 600)} color={colors.primaryBright} keep />
      ))}
      <HaloRect box={layoutBox(layout, "sum")} time={time} start={at(4, 100)} end={at(4, 600)} color={colors.success} keep />
    </VisualStoryFrame>
  );
}

export function FactsRulesVisual({ replayKey }: VisualProps) {
  const layout = VISUAL_LAYOUTS["facts-rules"];
  const spec = VISUAL_SPECS["facts-rules"];
  const story = useVisualStory(spec, replayKey);
  const { time, ambient, timeline } = story;
  const at = (beat: number, offset: number) => timeline.beats[beat]!.start + offset;

  const fact1 = layoutBox(layout, "fact1");
  const fact2 = layoutBox(layout, "fact2");
  const rule = layoutBox(layout, "rule");
  const conclusion = layoutBox(layout, "conclusion");
  const rule2Y = layoutText(layout, "rule2").y;
  const rule3Y = layoutText(layout, "rule3").y;

  return (
    <VisualStoryFrame story={story} label={spec.label}>
      <RevealRect box={fact1} time={time} ambient={ambient} start={at(0, 0)} end={at(0, 500)} />
      <RevealRect box={fact2} time={time} ambient={ambient} start={at(1, 0)} end={at(1, 500)} />
      <RevealRect box={rule} time={time} ambient={ambient} start={at(2, 0)} end={at(2, 600)} />
      <RevealRect box={conclusion} time={time} ambient={ambient} start={at(4, 200)} end={at(4, 600)} />
      <HaloRect box={fact2} time={time} start={at(1, 0)} end={at(1, 900)} />
      <FlowLine
        from={[fact1.x + fact1.w + 4, fact1.y + fact1.h / 2]}
        to={[rule.x - 4, rule2Y - 4]}
        color={colors.accent}
        time={time}
        start={at(3, 0)}
        end={at(3, 600)}
      />
      <FlowLine
        from={[fact2.x + fact2.w + 4, fact2.y + fact2.h / 2]}
        to={[rule.x - 4, rule3Y - 4]}
        color={colors.warning}
        time={time}
        start={at(3, 500)}
        end={at(3, 1100)}
      />
      <FlowLine
        from={[210, rule.y + rule.h + 4]}
        to={[200, conclusion.y - 4]}
        color={colors.success}
        time={time}
        start={at(4, 0)}
        end={at(4, 500)}
      />
      <ActiveLine x={rule.x + 6} y={rule2Y} width={rule.w - 12} time={time} start={at(3, 600)} end={at(3, 1500)} />
      <ActiveLine x={rule.x + 6} y={rule3Y} width={rule.w - 12} time={time} start={at(3, 1100)} end={at(3, 1650)} />
      <LayoutText layout={layout} id="fact1" time={time} start={at(0, 300)} />
      <LayoutText layout={layout} id="fact2" time={time} start={at(1, 300)} />
      <LayoutText layout={layout} id="rule1" color={colors.primaryBright} time={time} start={at(2, 300)} />
      <LayoutText layout={layout} id="rule2" time={time} start={at(2, 700)} />
      <LayoutText layout={layout} id="rule3" time={time} start={at(2, 1000)} />
      <LayoutText layout={layout} id="conclusion" color={colors.success} time={time} start={at(4, 600)} />
      <HaloRect box={conclusion} time={time} start={at(4, 600)} end={at(4, 1100)} color={colors.success} keep />
    </VisualStoryFrame>
  );
}

export function EventFlowVisual({ replayKey }: VisualProps) {
  const layout = VISUAL_LAYOUTS["event-flow"];
  const spec = VISUAL_SPECS["event-flow"];
  const story = useVisualStory(spec, replayKey);
  const { time, ambient, timeline } = story;
  const at = (beat: number, offset: number) => timeline.beats[beat]!.start + offset;

  const button = layoutBox(layout, "button");
  const handler = layoutBox(layout, "handler");
  const cart = layoutBox(layout, "cart");
  const cartValue = layoutText(layout, "cartValue");
  const buttonMidY = button.y + button.h / 2;

  return (
    <VisualStoryFrame story={story} label={spec.label}>
      <RevealRect box={button} time={time} ambient={ambient} start={at(0, 0)} end={at(0, 450)} />
      <RevealRect box={handler} time={time} ambient={ambient} start={at(0, 200)} end={at(0, 650)} />
      <RevealRect box={cart} time={time} ambient={ambient} start={at(0, 400)} end={at(0, 850)} />
      <HaloRect box={button} time={time} start={at(1, 200)} end={at(1, 1100)} />
      <TouchRing cx={button.x + button.w / 2} cy={buttonMidY} time={time} start={at(1, 200)} end={at(1, 900)} />
      <FlowLine
        from={[handler.x + handler.w + 4, handler.y + handler.h / 2]}
        to={[cart.x - 4, cart.y + cart.h / 2]}
        time={time}
        start={at(3, 200)}
        end={at(3, 700)}
      />
      <ActiveLine x={handler.x + 6} y={layoutText(layout, "handler1").y} width={handler.w - 12} time={time} start={at(2, 900)} end={at(2, 1700)} />
      <ActiveLine x={handler.x + 6} y={layoutText(layout, "handler2").y} width={handler.w - 12} time={time} start={at(3, 0)} end={at(3, 1200)} />
      <LayoutText layout={layout} id="button" time={time} start={at(0, 300)} />
      <LayoutText layout={layout} id="handler1" time={time} start={at(0, 500)} />
      <LayoutText layout={layout} id="handler2" time={time} start={at(0, 500)} />
      <LayoutText layout={layout} id="cartName" time={time} start={at(0, 700)} />
      <LayoutText layout={layout} id="note" color={colors.textMuted} time={time} start={at(4, 200)} />
      <ChangingValue
        x={cartValue.x}
        y={cartValue.y}
        fontSize={cartValue.fontSize}
        time={time}
        steps={[
          { at: at(0, 700), text: "0" },
          { at: at(3, 800), text: "1", color: colors.success }
        ]}
      />
      <MovingToken
        text="toque"
        width={42}
        fontSize={9}
        color={colors.accent}
        time={time}
        showAt={at(2, 0)}
        hideAt={at(2, 850)}
        stops={[
          { at: at(2, 100), x: button.x + button.w / 2, y: buttonMidY + 34 },
          { at: at(2, 900), x: handler.x - 4, y: buttonMidY + 34 }
        ]}
      />
      <HaloRect box={button} time={time} start={at(4, 200)} end={at(4, 700)} color={colors.primaryBright} keep />
    </VisualStoryFrame>
  );
}

export function ReactiveCellsVisual({ replayKey }: VisualProps) {
  const layout = VISUAL_LAYOUTS["reactive-cells"];
  const spec = VISUAL_SPECS["reactive-cells"];
  const story = useVisualStory(spec, replayKey);
  const { time, ambient, timeline } = story;
  const at = (beat: number, offset: number) => timeline.beats[beat]!.start + offset;

  const price = layoutBox(layout, "price");
  const amount = layoutBox(layout, "amount");
  const total = layoutBox(layout, "total");
  const amountValue = layoutText(layout, "amountValue");
  const totalValue = layoutText(layout, "totalValue");
  const priceOut = { x: price.x + price.w, y: price.y + price.h / 2 };
  const amountOut = { x: amount.x + amount.w, y: amount.y + amount.h / 2 };
  const totalIn = { x: total.x, y: total.y + total.h / 2 };
  const lineStart = { x: price.x + price.w + 4, y: priceOut.y };
  const lineEnd = { x: total.x - 4, y: totalIn.y };

  return (
    <VisualStoryFrame story={story} label={spec.label}>
      <RevealRect box={price} time={time} ambient={ambient} start={at(0, 0)} end={at(0, 450)} />
      <RevealRect box={amount} time={time} ambient={ambient} start={at(0, 200)} end={at(0, 650)} />
      <RevealRect box={total} time={time} ambient={ambient} start={at(0, 400)} end={at(0, 850)} />
      <HaloRect box={amount} time={time} start={at(2, 0)} end={at(2, 900)} color={colors.warning} />
      <HaloRect box={total} time={time} start={at(3, 1050)} end={at(3, 1500)} />
      <Line x1={lineStart.x} y1={lineStart.y} x2={lineEnd.x} y2={lineEnd.y} stroke={colors.border} strokeWidth={2} opacity={0.4} />
      <Line x1={lineStart.x} y1={amountOut.y} x2={lineEnd.x} y2={lineEnd.y} stroke={colors.border} strokeWidth={2} opacity={0.4} />
      <LayoutText layout={layout} id="priceName" time={time} start={at(0, 300)} />
      <LayoutText layout={layout} id="amountName" time={time} start={at(0, 500)} />
      <LayoutText layout={layout} id="totalName" time={time} start={at(0, 700)} />
      <LayoutText layout={layout} id="priceValue" time={time} start={at(0, 900)} />
      <LayoutText layout={layout} id="note" color={colors.textMuted} time={time} start={at(4, 200)} />
      <ChangingValue
        x={amountValue.x}
        y={amountValue.y}
        fontSize={amountValue.fontSize}
        time={time}
        steps={[
          { at: at(0, 1000), text: "2" },
          { at: at(2, 500), text: "3", color: colors.warning }
        ]}
      />
      <ChangingValue
        x={totalValue.x}
        y={totalValue.y}
        fontSize={totalValue.fontSize}
        time={time}
        steps={[
          { at: at(1, 950), text: "20" },
          { at: at(4, 100), text: "30", color: colors.success }
        ]}
      />
      <MovingToken
        text="10"
        width={32}
        color={colors.accent}
        time={time}
        showAt={at(1, 0)}
        hideAt={at(1, 850)}
        stops={[{ at: at(1, 200), x: priceOut.x, y: priceOut.y }, { at: at(1, 900), x: totalIn.x, y: totalIn.y }]}
      />
      <MovingToken
        text="2"
        width={32}
        color={colors.accent}
        time={time}
        showAt={at(1, 0)}
        hideAt={at(1, 850)}
        stops={[{ at: at(1, 200), x: amountOut.x, y: amountOut.y }, { at: at(1, 900), x: totalIn.x, y: totalIn.y }]}
      />
      <MovingToken
        text="3"
        width={32}
        color={colors.warning}
        time={time}
        showAt={at(3, 0)}
        hideAt={at(3, 1050)}
        stops={[{ at: at(3, 200), x: amountOut.x, y: amountOut.y }, { at: at(3, 1100), x: totalIn.x, y: totalIn.y }]}
      />
      <HaloRect box={total} time={time} start={at(4, 200)} end={at(4, 700)} color={colors.success} keep />
    </VisualStoryFrame>
  );
}
