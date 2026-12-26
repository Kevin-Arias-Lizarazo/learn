import React from "react";
import Animated, { useAnimatedProps, type SharedValue } from "react-native-reanimated";
import { G } from "react-native-svg";
import { colors } from "../../theme";
import { layoutBox, layoutText, VISUAL_LAYOUTS } from "../../visuals/layout";
import { VISUAL_SPECS } from "../../visuals/specs";
import { ActiveLine, ChangingValue, FlowLine, LayoutText, MovingToken } from "./MotionParts";
import { useVisualStory, VisualStoryFrame, windowProgress } from "./story";
import { HaloRect, RevealRect } from "./VisualParts";

const AnimatedG = Animated.createAnimatedComponent(G);

interface VisualProps {
  replayKey: number;
}

/** Fades what it contains to `to` and leaves it there. */
function DimGroup({
  time,
  dimStart,
  dimEnd,
  to,
  children
}: {
  time: SharedValue<number>;
  dimStart: number;
  dimEnd: number;
  to: number;
  children: React.ReactNode;
}) {
  const props = useAnimatedProps(() => ({
    opacity: 1 - (1 - to) * windowProgress(time.value, dimStart, dimEnd)
  }));
  return <AnimatedG animatedProps={props}>{children}</AnimatedG>;
}

export function InheritTreeVisual({ replayKey }: VisualProps) {
  const layout = VISUAL_LAYOUTS["inherit-tree"];
  const spec = VISUAL_SPECS["inherit-tree"];
  const story = useVisualStory(spec, replayKey);
  const { time, ambient, timeline } = story;
  const at = (beat: number, offset: number) => timeline.beats[beat]!.start + offset;

  const parent = layoutBox(layout, "parent");
  const children = [
    { id: "left", beat: 1, fromX: 134, toX: 90, own: colors.success, ownAt: at(2, 200) },
    { id: "right", beat: 3, fromX: 186, toX: 230, own: colors.warning, ownAt: at(3, 1450) }
  ].map((child) => ({ ...child, box: layoutBox(layout, child.id) }));

  return (
    <VisualStoryFrame story={story} label={spec.label}>
      <RevealRect
        box={parent}
        stroke={colors.primaryBright}
        time={time}
        ambient={ambient}
        start={at(0, 0)}
        end={at(0, 600)}
      />
      {children.map((child) => (
        <RevealRect
          key={`box-${child.id}`}
          box={child.box}
          time={time}
          ambient={ambient}
          start={at(child.beat, 500)}
          end={at(child.beat, 900)}
        />
      ))}
      <HaloRect
        box={children[0]!.box}
        time={time}
        start={at(2, 200)}
        end={at(2, 1100)}
        color={colors.success}
      />
      {children.map((child) => (
        <FlowLine
          key={`line-${child.id}`}
          from={[child.fromX, parent.y + parent.h + 4]}
          to={[child.toX, child.box.y - 4]}
          time={time}
          start={at(child.beat, 0)}
          end={at(child.beat, 600)}
        />
      ))}
      <LayoutText layout={layout} id="parentTitle" time={time} start={at(0, 300)} />
      <LayoutText layout={layout} id="parent1" time={time} start={at(0, 500)} />
      <LayoutText layout={layout} id="parent2" time={time} start={at(0, 700)} />
      {children.map((child) => (
        <React.Fragment key={`texts-${child.id}`}>
          <LayoutText layout={layout} id={`${child.id}Title`} time={time} start={at(child.beat, 900)} />
          <LayoutText
            layout={layout}
            id={`${child.id}1`}
            color={colors.accent}
            time={time}
            start={at(child.beat, 1100)}
          />
          <LayoutText layout={layout} id={`${child.id}2`} color={child.own} time={time} start={child.ownAt} />
        </React.Fragment>
      ))}
      <LayoutText layout={layout} id="note" color={colors.textMuted} time={time} start={at(4, 200)} />
      <HaloRect box={parent} time={time} start={at(4, 200)} end={at(4, 700)} color={colors.primaryBright} keep />
    </VisualStoryFrame>
  );
}

export function OverrideActionVisual({ replayKey }: VisualProps) {
  const layout = VISUAL_LAYOUTS["override-action"];
  const spec = VISUAL_SPECS["override-action"];
  const story = useVisualStory(spec, replayKey);
  const { time, ambient, timeline } = story;
  const at = (beat: number, offset: number) => timeline.beats[beat]!.start + offset;

  const parent = layoutBox(layout, "parent");
  const child = layoutBox(layout, "child");
  const childValue = layoutText(layout, "childValue");

  return (
    <VisualStoryFrame story={story} label={spec.label}>
      <RevealRect box={parent} time={time} ambient={ambient} start={at(0, 0)} end={at(0, 500)} />
      <RevealRect box={child} time={time} ambient={ambient} start={at(1, 400)} end={at(1, 900)} />
      <HaloRect box={child} time={time} start={at(3, 0)} end={at(3, 900)} color={colors.success} />
      <FlowLine
        from={[parent.x + parent.w + 4, parent.y + parent.h / 2]}
        to={[child.x - 4, child.y + child.h / 2]}
        time={time}
        start={at(1, 0)}
        end={at(1, 500)}
      />
      <LayoutText layout={layout} id="parentTitle" time={time} start={at(0, 300)} />
      <LayoutText layout={layout} id="parentAction" time={time} start={at(0, 500)} />
      <LayoutText layout={layout} id="parentValue" color={colors.accent} time={time} start={at(0, 700)} />
      <LayoutText layout={layout} id="childTitle" time={time} start={at(1, 900)} />
      <LayoutText layout={layout} id="childAction" time={time} start={at(1, 1050)} />
      <LayoutText layout={layout} id="note" color={colors.textMuted} time={time} start={at(4, 200)} />
      <ChangingValue
        x={childValue.x}
        y={childValue.y}
        fontSize={childValue.fontSize}
        time={time}
        steps={[
          { at: at(1, 1200), text: "volando", color: colors.accent },
          { at: at(2, 1500), text: "" },
          { at: at(3, 0), text: "nadando", color: colors.success }
        ]}
      />
      <DimGroup time={time} dimStart={at(2, 1300)} dimEnd={at(2, 1500)} to={0}>
        <FlowLine
          from={[childValue.x - 26, childValue.y - 4]}
          to={[childValue.x + 26, childValue.y - 4]}
          color={colors.danger}
          time={time}
          start={at(2, 300)}
          end={at(2, 700)}
          arrow={false}
        />
      </DimGroup>
      <HaloRect box={parent} time={time} start={at(4, 200)} end={at(4, 700)} color={colors.accent} keep />
      <HaloRect box={child} time={time} start={at(4, 200)} end={at(4, 700)} color={colors.success} keep />
    </VisualStoryFrame>
  );
}

export function SameMessageVisual({ replayKey }: VisualProps) {
  const layout = VISUAL_LAYOUTS["same-message"];
  const spec = VISUAL_SPECS["same-message"];
  const story = useVisualStory(spec, replayKey);
  const { time, ambient, timeline } = story;
  const at = (beat: number, offset: number) => timeline.beats[beat]!.start + offset;

  const sender = layoutBox(layout, "sender");
  const start = { x: sender.x + sender.w / 2, y: sender.y + sender.h };
  const receivers = [
    { id: "one", color: colors.accent },
    { id: "two", color: colors.warning },
    { id: "three", color: colors.success }
  ].map((receiver) => ({ ...receiver, box: layoutBox(layout, receiver.id) }));

  return (
    <VisualStoryFrame story={story} label={spec.label}>
      {receivers.map(({ id, box }, index) => (
        <RevealRect
          key={`box-${id}`}
          box={box}
          time={time}
          ambient={ambient}
          start={at(0, index * 200)}
          end={at(0, index * 200 + 400)}
        />
      ))}
      <RevealRect box={sender} time={time} ambient={ambient} start={at(0, 700)} end={at(0, 1100)} />
      {receivers.map(({ id, box, color }, index) => (
        <HaloRect
          key={`light-${id}`}
          box={box}
          time={time}
          start={at(2, index * 600)}
          end={at(2, index * 600 + 600)}
          color={color}
        />
      ))}
      {receivers.map(({ id, color }, index) => (
        <React.Fragment key={`texts-${id}`}>
          <LayoutText layout={layout} id={`${id}Title`} time={time} start={at(0, index * 200 + 300)} />
          <LayoutText
            layout={layout}
            id={`${id}Value`}
            color={color}
            time={time}
            start={at(2, index * 600 + 200)}
          />
        </React.Fragment>
      ))}
      <LayoutText layout={layout} id="sender" time={time} start={at(0, 900)} />
      <LayoutText layout={layout} id="note" color={colors.textMuted} time={time} start={at(3, 200)} />
      {receivers.map(({ id, box }) => (
        <MovingToken
          key={`token-${id}`}
          text="sonar()"
          width={50}
          color={colors.accent}
          time={time}
          showAt={at(1, 100)}
          hideAt={at(1, 1250)}
          stops={[
            { at: at(1, 400), ...start },
            { at: at(1, 1300), x: box.x + box.w / 2, y: box.y }
          ]}
        />
      ))}
      {receivers.map(({ id, box, color }) => (
        <HaloRect
          key={`keep-${id}`}
          box={box}
          time={time}
          start={at(3, 200)}
          end={at(3, 700)}
          color={color}
          keep
        />
      ))}
    </VisualStoryFrame>
  );
}

export function ContractCheckVisual({ replayKey }: VisualProps) {
  const layout = VISUAL_LAYOUTS["contract-check"];
  const spec = VISUAL_SPECS["contract-check"];
  const story = useVisualStory(spec, replayKey);
  const { time, ambient, timeline } = story;
  const at = (beat: number, offset: number) => timeline.beats[beat]!.start + offset;

  const contract = layoutBox(layout, "contract");
  const three = layoutBox(layout, "three");
  const checks = [
    { id: "one", beat: 1, lineEnd: 1500 },
    { id: "two", beat: 2, lineEnd: 1400 },
    { id: "three", beat: 3, lineEnd: 1500 }
  ];
  const passed = checks.slice(0, 2);
  const classParts = (id: string, beat: number, valueColor?: string) => (
    <>
      <RevealRect
        box={layoutBox(layout, id)}
        time={time}
        ambient={ambient}
        start={at(beat, 0)}
        end={at(beat, 400)}
      />
      <LayoutText layout={layout} id={`${id}Title`} time={time} start={at(beat, 300)} />
      <LayoutText layout={layout} id={`${id}Value`} color={valueColor} time={time} start={at(beat, 600)} />
    </>
  );

  return (
    <VisualStoryFrame story={story} label={spec.label}>
      <RevealRect
        box={contract}
        stroke={colors.primaryBright}
        time={time}
        ambient={ambient}
        start={at(0, 0)}
        end={at(0, 600)}
      />
      {passed.map(({ id, beat }) => (
        <React.Fragment key={`class-${id}`}>{classParts(id, beat)}</React.Fragment>
      ))}
      <DimGroup time={time} dimStart={at(3, 1300)} dimEnd={at(3, 1700)} to={0.4}>
        {classParts("three", 3, colors.danger)}
      </DimGroup>
      {checks.map(({ id, beat, lineEnd }) => (
        <ActiveLine
          key={`active-${id}`}
          x={contract.x + 6}
          y={layoutText(layout, "contract1").y}
          width={contract.w - 12}
          time={time}
          start={at(beat, 700)}
          end={at(beat, lineEnd)}
        />
      ))}
      <HaloRect box={three} time={time} start={at(3, 900)} end={at(3, 1700)} color={colors.danger} />
      <LayoutText layout={layout} id="contractTitle" time={time} start={at(0, 300)} />
      <LayoutText layout={layout} id="contract1" time={time} start={at(0, 500)} />
      <LayoutText layout={layout} id="note" color={colors.textMuted} time={time} start={at(4, 200)} />
      {passed.map(({ id, beat }) => (
        <HaloRect
          key={`keep-${id}`}
          box={layoutBox(layout, id)}
          time={time}
          start={at(beat, 1000)}
          end={at(beat, 1350)}
          color={colors.success}
          keep
        />
      ))}
    </VisualStoryFrame>
  );
}

export function ResponsibilitySplitVisual({ replayKey }: VisualProps) {
  const layout = VISUAL_LAYOUTS["responsibility-split"];
  const spec = VISUAL_SPECS["responsibility-split"];
  const story = useVisualStory(spec, replayKey);
  const { time, ambient, timeline } = story;
  const at = (beat: number, offset: number) => timeline.beats[beat]!.start + offset;

  const big = layoutBox(layout, "big");
  const moves = [
    { id: "one", task: "task1", text: "cobrar()", width: 54, y: 76, color: colors.accent },
    { id: "two", task: "task2", text: "imprimir()", width: 62, y: 98, color: colors.warning },
    { id: "three", task: "task3", text: "guardar()", width: 58, y: 120, color: colors.success }
  ].map((move, index) => ({ ...move, beat: index + 1, box: layoutBox(layout, move.id) }));

  return (
    <VisualStoryFrame story={story} label={spec.label}>
      <DimGroup time={time} dimStart={at(4, 200)} dimEnd={at(4, 700)} to={0.3}>
        <RevealRect box={big} time={time} ambient={ambient} start={at(0, 0)} end={at(0, 600)} />
        <LayoutText layout={layout} id="bigTitle" time={time} start={at(0, 300)} />
      </DimGroup>
      {moves.map(({ id, box, beat }) => (
        <RevealRect
          key={`box-${id}`}
          box={box}
          time={time}
          ambient={ambient}
          start={at(beat, 600)}
          end={at(beat, 900)}
        />
      ))}
      {moves.map(({ id, task, beat, color }, index) => (
        <React.Fragment key={`texts-${id}`}>
          <DimGroup time={time} dimStart={at(beat, 250)} dimEnd={at(beat, 500)} to={0.25}>
            <LayoutText layout={layout} id={task} time={time} start={at(0, 400 + index * 250)} />
          </DimGroup>
          <LayoutText layout={layout} id={`${id}Title`} time={time} start={at(beat, 950)} />
          <LayoutText layout={layout} id={`${id}Value`} color={color} time={time} start={at(beat, 1000)} />
        </React.Fragment>
      ))}
      {moves.map(({ id, text, width, y, color, box, beat }) => (
        <MovingToken
          key={`token-${id}`}
          text={text}
          width={width}
          color={color}
          time={time}
          showAt={at(beat, 100)}
          hideAt={at(beat, 900)}
          stops={[
            { at: at(beat, 250), x: big.x + big.w - 10, y },
            { at: at(beat, 950), x: box.x, y: box.y + box.h / 2 }
          ]}
        />
      ))}
      {moves.map(({ id, box, color }) => (
        <HaloRect
          key={`keep-${id}`}
          box={box}
          time={time}
          start={at(4, 200)}
          end={at(4, 700)}
          color={color}
          keep
        />
      ))}
    </VisualStoryFrame>
  );
}

export function CompositionSwapVisual({ replayKey }: VisualProps) {
  const layout = VISUAL_LAYOUTS["composition-swap"];
  const spec = VISUAL_SPECS["composition-swap"];
  const story = useVisualStory(spec, replayKey);
  const { time, ambient, timeline } = story;
  const at = (beat: number, offset: number) => timeline.beats[beat]!.start + offset;

  const robot = layoutBox(layout, "robot");
  const slot = layoutBox(layout, "slot");
  const slotValue = layoutText(layout, "slot");
  const result = layoutText(layout, "result");
  const slotY = slot.y + slot.h / 2;

  return (
    <VisualStoryFrame story={story} label={spec.label}>
      <RevealRect box={robot} time={time} ambient={ambient} start={at(0, 0)} end={at(0, 600)} />
      <RevealRect box={slot} time={time} ambient={ambient} start={at(0, 400)} end={at(0, 800)} />
      <HaloRect box={slot} time={time} start={at(1, 0)} end={at(1, 600)} />
      <HaloRect box={slot} time={time} start={at(3, 0)} end={at(3, 600)} color={colors.warning} />
      <LayoutText layout={layout} id="title" time={time} start={at(0, 300)} />
      <LayoutText layout={layout} id="action" time={time} start={at(0, 900)} />
      <LayoutText layout={layout} id="note" color={colors.textMuted} time={time} start={at(4, 200)} />
      <ChangingValue
        x={slotValue.x}
        y={slotValue.y}
        fontSize={slotValue.fontSize}
        time={time}
        steps={[
          { at: at(0, 700), text: "ruedas", color: colors.accent },
          { at: at(2, 300), text: "" },
          { at: at(2, 1500), text: "patas", color: colors.warning }
        ]}
      />
      <ChangingValue
        x={result.x}
        y={result.y}
        fontSize={result.fontSize}
        time={time}
        steps={[
          { at: at(1, 600), text: "rueda", color: colors.accent },
          { at: at(3, 600), text: "camina", color: colors.warning }
        ]}
      />
      <MovingToken
        text="ruedas"
        width={50}
        color={colors.accent}
        time={time}
        showAt={at(2, 200)}
        hideAt={at(2, 1050)}
        stops={[
          { at: at(2, 300), x: slot.x + slot.w, y: slotY },
          { at: at(2, 1000), x: 276, y: slotY }
        ]}
      />
      <MovingToken
        text="patas"
        width={46}
        color={colors.warning}
        time={time}
        showAt={at(2, 600)}
        hideAt={at(2, 1450)}
        stops={[
          { at: at(2, 700), x: 44, y: slotY },
          { at: at(2, 1500), x: slot.x, y: slotY }
        ]}
      />
      <HaloRect box={robot} time={time} start={at(4, 200)} end={at(4, 700)} color={colors.success} keep />
    </VisualStoryFrame>
  );
}
