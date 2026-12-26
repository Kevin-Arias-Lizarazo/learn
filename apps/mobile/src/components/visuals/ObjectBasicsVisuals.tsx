import React from "react";
import type { SharedValue } from "react-native-reanimated";
import { colors } from "../../theme";
import { layoutBox, layoutText, VISUAL_LAYOUTS, type VisualBox, type VisualLayout } from "../../visuals/layout";
import { VISUAL_SPECS } from "../../visuals/specs";
import { ChangingValue, FlowLine, LayoutText, MovingToken, type ValueStep } from "./MotionParts";
import { useVisualStory, VisualStoryFrame } from "./story";
import { HaloRect, RevealRect } from "./VisualParts";

interface VisualProps {
  replayKey: number;
}

type BeatAt = (beat: number, offset: number) => number;

interface TimedText {
  id: string;
  start: number;
  color?: string;
}

/** Middle of each side of a box: pills stop and leave there, never over a name. */
function borders(box: VisualBox) {
  const centreX = box.x + box.w / 2;
  const centreY = box.y + box.h / 2;
  return {
    left: { x: box.x, y: centreY },
    right: { x: box.x + box.w, y: centreY },
    top: { x: centreX, y: box.y },
    bottom: { x: centreX, y: box.y + box.h }
  };
}

function TimedTexts({
  layout,
  items,
  time
}: {
  layout: VisualLayout;
  items: readonly TimedText[];
  time: SharedValue<number>;
}) {
  return (
    <>
      {items.map((item) => (
        <LayoutText key={item.id} layout={layout} id={item.id} color={item.color} time={time} start={item.start} />
      ))}
    </>
  );
}

/** A value that changes, placed where the layout puts its text. */
function LayoutValue({
  layout,
  id,
  steps,
  time
}: {
  layout: VisualLayout;
  id: string;
  steps: readonly ValueStep[];
  time: SharedValue<number>;
}) {
  const item = layoutText(layout, id);
  return <ChangingValue x={item.x} y={item.y} fontSize={item.fontSize} time={time} steps={steps} />;
}

export function ClassMoldVisual({ replayKey }: VisualProps) {
  const layout = VISUAL_LAYOUTS["class-mold"];
  const spec = VISUAL_SPECS["class-mold"];
  const story = useVisualStory(spec, replayKey);
  const { time, ambient, timeline } = story;
  const at: BeatAt = (beat, offset) => timeline.beats[beat]!.start + offset;

  const mold = layoutBox(layout, "mold");
  const objects = [
    { beat: 1, id: "first", color: colors.accent, from: [122, 74], to: [190, 45] },
    { beat: 2, id: "second", color: colors.warning, from: [122, 98], to: [190, 125] }
  ] as const;

  return (
    <VisualStoryFrame story={story} label={spec.label}>
      <RevealRect box={mold} stroke={colors.primaryBright} time={time} ambient={ambient} start={at(0, 0)} end={at(0, 600)} />
      {objects.map(({ beat, id }) => (
        <RevealRect key={id} box={layoutBox(layout, id)} time={time} ambient={ambient} start={at(beat, 700)} end={at(beat, 1100)} />
      ))}
      {objects.map(({ beat, id }) => (
        <HaloRect key={id} box={mold} time={time} start={at(beat, 0)} end={at(beat, 600)} />
      ))}
      {objects.map(({ beat, id, color, from, to }) => (
        <FlowLine key={id} from={from} to={to} color={color} time={time} start={at(beat, 200)} end={at(beat, 800)} />
      ))}
      <TimedTexts
        layout={layout}
        time={time}
        items={[
          { id: "moldTitle", start: at(0, 300), color: colors.primaryBright },
          { id: "mold1", start: at(0, 500) },
          { id: "mold2", start: at(0, 700) },
          ...objects.flatMap(({ beat, id, color }) => [
            { id: `${id}Title`, start: at(beat, 1100), color },
            { id: `${id}1`, start: at(beat, 1250) },
            { id: `${id}2`, start: at(beat, 1400) }
          ]),
          { id: "note", start: at(3, 200), color: colors.textMuted }
        ]}
      />
      {objects.map(({ id, color }) => (
        <HaloRect key={id} box={layoutBox(layout, id)} time={time} start={at(3, 200)} end={at(3, 700)} color={color} keep />
      ))}
    </VisualStoryFrame>
  );
}

export function OwnStateVisual({ replayKey }: VisualProps) {
  const layout = VISUAL_LAYOUTS["own-state"];
  const spec = VISUAL_SPECS["own-state"];
  const story = useVisualStory(spec, replayKey);
  const { time, ambient, timeline } = story;
  const at: BeatAt = (beat, offset) => timeline.beats[beat]!.start + offset;

  const home = layoutBox(layout, "home");
  const away = layoutBox(layout, "away");

  return (
    <VisualStoryFrame story={story} label={spec.label}>
      <RevealRect box={home} time={time} ambient={ambient} start={at(0, 0)} end={at(0, 500)} />
      <RevealRect box={away} time={time} ambient={ambient} start={at(0, 200)} end={at(0, 700)} />
      <HaloRect box={home} time={time} start={at(2, 0)} end={at(2, 900)} color={colors.warning} />
      <TimedTexts
        layout={layout}
        time={time}
        items={[
          { id: "homeName", start: at(0, 300), color: colors.primaryBright },
          { id: "homeLabel", start: at(0, 450) },
          { id: "awayName", start: at(0, 500), color: colors.primaryBright },
          { id: "awayLabel", start: at(0, 650) },
          { id: "note", start: at(3, 200), color: colors.textMuted }
        ]}
      />
      <LayoutValue
        layout={layout}
        id="homeValue"
        time={time}
        steps={[
          { at: at(0, 600), text: "0" },
          { at: at(2, 400), text: "1", color: colors.success }
        ]}
      />
      <LayoutValue layout={layout} id="awayValue" time={time} steps={[{ at: at(0, 800), text: "0" }]} />
      <MovingToken
        text="gol()"
        width={48}
        time={time}
        showAt={at(1, 100)}
        hideAt={at(1, 1450)}
        stops={[
          { at: at(1, 300), x: 160, y: 24 },
          { at: at(1, 700), x: 160, y: 24 },
          { at: at(1, 1500), ...borders(home).top }
        ]}
      />
      <HaloRect box={home} time={time} start={at(3, 200)} end={at(3, 700)} color={colors.success} keep />
    </VisualStoryFrame>
  );
}

export function MethodCallVisual({ replayKey }: VisualProps) {
  const layout = VISUAL_LAYOUTS["method-call"];
  const spec = VISUAL_SPECS["method-call"];
  const story = useVisualStory(spec, replayKey);
  const { time, ambient, timeline } = story;
  const at: BeatAt = (beat, offset) => timeline.beats[beat]!.start + offset;

  const data = layoutBox(layout, "data");
  const action = layoutBox(layout, "action");

  return (
    <VisualStoryFrame story={story} label={spec.label}>
      <RevealRect box={layoutBox(layout, "object")} time={time} ambient={ambient} start={at(0, 0)} end={at(0, 500)} />
      <RevealRect box={data} time={time} ambient={ambient} start={at(0, 200)} end={at(0, 600)} />
      <RevealRect box={action} time={time} ambient={ambient} start={at(0, 500)} end={at(0, 900)} />
      <HaloRect box={action} time={time} start={at(2, 0)} end={at(2, 1500)} color={colors.warning} />
      <HaloRect box={data} time={time} start={at(2, 300)} end={at(2, 1200)} />
      <TimedTexts
        layout={layout}
        time={time}
        items={[
          { id: "title", start: at(0, 300), color: colors.primaryBright },
          { id: "data", start: at(0, 500) },
          { id: "action", start: at(0, 800) },
          { id: "note", start: at(3, 200), color: colors.textMuted }
        ]}
      />
      <MovingToken
        text="total(3)"
        width={56}
        time={time}
        showAt={at(1, 100)}
        hideAt={at(1, 1450)}
        stops={[
          { at: at(1, 300), x: 44, y: 107 },
          { at: at(1, 700), x: 44, y: 107 },
          { at: at(1, 1500), x: action.x - 16, y: 107 }
        ]}
      />
      <MovingToken
        text="300"
        width={40}
        color={colors.success}
        time={time}
        showAt={at(3, 100)}
        stops={[
          { at: at(3, 200), x: action.x + action.w + 12, y: 107 },
          { at: at(3, 1000), x: 272, y: 107 }
        ]}
      />
    </VisualStoryFrame>
  );
}

export function ConstructorBuildVisual({ replayKey }: VisualProps) {
  const layout = VISUAL_LAYOUTS["constructor-build"];
  const spec = VISUAL_SPECS["constructor-build"];
  const story = useVisualStory(spec, replayKey);
  const { time, ambient, timeline } = story;
  const at: BeatAt = (beat, offset) => timeline.beats[beat]!.start + offset;

  const object = layoutBox(layout, "object");
  const slot1 = layoutBox(layout, "slot1");
  const slot2 = layoutBox(layout, "slot2");
  const sent = [
    { beat: 2, text: "Ana", color: colors.accent, fromX: 214, target: { x: slot1.x + slot1.w - 16, y: slot1.y } },
    { beat: 3, text: "100", color: colors.warning, fromX: 236, target: borders(slot2).right }
  ];

  return (
    <VisualStoryFrame story={story} label={spec.label}>
      <RevealRect box={layoutBox(layout, "order")} time={time} ambient={ambient} start={at(0, 0)} end={at(0, 600)} />
      <RevealRect box={object} time={time} ambient={ambient} start={at(1, 0)} end={at(1, 600)} />
      <RevealRect box={slot1} time={time} ambient={ambient} start={at(1, 700)} end={at(1, 1100)} />
      <RevealRect box={slot2} time={time} ambient={ambient} start={at(1, 850)} end={at(1, 1250)} />
      <TimedTexts
        layout={layout}
        time={time}
        items={[
          { id: "order", start: at(0, 300) },
          { id: "objectTitle", start: at(1, 500), color: colors.primaryBright },
          { id: "label1", start: at(1, 700) },
          { id: "label2", start: at(1, 850) },
          { id: "value1", start: at(2, 1050), color: colors.accent },
          { id: "value2", start: at(3, 1050), color: colors.warning },
          { id: "note", start: at(4, 200), color: colors.textMuted }
        ]}
      />
      {sent.map(({ beat, text, color, fromX, target }) => (
        <MovingToken
          key={text}
          text={text}
          width={38}
          color={color}
          time={time}
          showAt={at(beat, 100)}
          hideAt={at(beat, 1000)}
          stops={[
            { at: at(beat, 250), x: fromX, y: 46 },
            { at: at(beat, 1050), ...target }
          ]}
        />
      ))}
      <HaloRect box={object} time={time} start={at(4, 200)} end={at(4, 700)} color={colors.success} keep />
    </VisualStoryFrame>
  );
}

/** The two attempts to change the balance: one bounces on the wall, one uses the door. */
function CapsuleTokens({ door, time, at }: { door: VisualBox; time: SharedValue<number>; at: BeatAt }) {
  return (
    <>
      <MovingToken
        text="saldo <- -50"
        width={84}
        color={colors.danger}
        time={time}
        showAt={at(1, 100)}
        hideAt={at(1, 1450)}
        stops={[
          { at: at(1, 300), x: 56, y: 72 },
          { at: at(1, 900), x: 110, y: 72 },
          { at: at(1, 1300), x: 56, y: 72 }
        ]}
      />
      <MovingToken
        text="retirar(30)"
        width={76}
        time={time}
        showAt={at(2, 100)}
        hideAt={at(2, 1350)}
        stops={[
          { at: at(2, 300), x: 56, y: 111 },
          { at: at(2, 700), x: 56, y: 111 },
          { at: at(2, 1400), ...borders(door).left }
        ]}
      />
    </>
  );
}

export function CapsuleGuardVisual({ replayKey }: VisualProps) {
  const layout = VISUAL_LAYOUTS["capsule-guard"];
  const spec = VISUAL_SPECS["capsule-guard"];
  const story = useVisualStory(spec, replayKey);
  const { time, ambient, timeline } = story;
  const at: BeatAt = (beat, offset) => timeline.beats[beat]!.start + offset;

  const wall = layoutBox(layout, "wall");
  const data = layoutBox(layout, "data");
  const door = layoutBox(layout, "door");
  const lineFrom = borders(door).top;
  const lineTo = borders(data).bottom;

  return (
    <VisualStoryFrame story={story} label={spec.label}>
      <RevealRect box={wall} stroke={colors.primaryBright} time={time} ambient={ambient} start={at(0, 0)} end={at(0, 600)} />
      <RevealRect box={data} time={time} ambient={ambient} start={at(0, 400)} end={at(0, 800)} />
      <RevealRect box={door} time={time} ambient={ambient} start={at(0, 700)} end={at(0, 1100)} />
      <HaloRect box={wall} time={time} start={at(1, 850)} end={at(1, 1350)} color={colors.danger} />
      <HaloRect box={door} time={time} start={at(2, 1300)} end={at(2, 1850)} color={colors.success} />
      <FlowLine
        from={[lineFrom.x, lineFrom.y]}
        to={[lineTo.x, lineTo.y]}
        color={colors.success}
        time={time}
        start={at(3, 0)}
        end={at(3, 400)}
      />
      <TimedTexts
        layout={layout}
        time={time}
        items={[
          { id: "title", start: at(0, 300), color: colors.primaryBright },
          { id: "dataName", start: at(0, 700) },
          { id: "door", start: at(0, 900) },
          { id: "blocked", start: at(1, 1400), color: colors.danger },
          { id: "allowed", start: at(2, 1400), color: colors.success },
          { id: "note", start: at(3, 200), color: colors.textMuted }
        ]}
      />
      <LayoutValue
        layout={layout}
        id="value"
        time={time}
        steps={[
          { at: at(0, 700), text: "100" },
          { at: at(3, 500), text: "70", color: colors.success }
        ]}
      />
      <CapsuleTokens door={door} time={time} at={at} />
      <HaloRect box={data} time={time} start={at(3, 600)} end={at(3, 1100)} color={colors.success} keep />
    </VisualStoryFrame>
  );
}

export function HasAVisual({ replayKey }: VisualProps) {
  const layout = VISUAL_LAYOUTS["has-a"];
  const spec = VISUAL_SPECS["has-a"];
  const story = useVisualStory(spec, replayKey);
  const { time, ambient, timeline } = story;
  const at: BeatAt = (beat, offset) => timeline.beats[beat]!.start + offset;

  const car = layoutBox(layout, "car");
  const engine = layoutBox(layout, "engine");
  const action = layoutBox(layout, "action");
  const actionOut = borders(action).right;

  return (
    <VisualStoryFrame story={story} label={spec.label}>
      <RevealRect box={car} time={time} ambient={ambient} start={at(0, 0)} end={at(0, 600)} />
      <RevealRect box={engine} time={time} ambient={ambient} start={at(0, 400)} end={at(0, 800)} />
      <RevealRect box={action} time={time} ambient={ambient} start={at(0, 600)} end={at(0, 1000)} />
      <HaloRect box={action} time={time} start={at(1, 1100)} end={at(1, 1650)} />
      <HaloRect box={engine} time={time} start={at(2, 600)} end={at(2, 1500)} color={colors.warning} />
      <FlowLine
        from={[actionOut.x + 2, actionOut.y]}
        to={[202, 63]}
        color={colors.warning}
        time={time}
        start={at(2, 100)}
        end={at(2, 600)}
      />
      <TimedTexts
        layout={layout}
        time={time}
        items={[
          { id: "carTitle", start: at(0, 300), color: colors.primaryBright },
          { id: "engineTitle", start: at(0, 700), color: colors.primaryBright },
          { id: "engineLabel", start: at(0, 850) },
          { id: "action", start: at(0, 900) },
          { id: "note", start: at(4, 200), color: colors.textMuted }
        ]}
      />
      <LayoutValue
        layout={layout}
        id="engineValue"
        time={time}
        steps={[
          { at: at(0, 1000), text: "apagado", color: colors.textMuted },
          { at: at(3, 200), text: "prendido", color: colors.success }
        ]}
      />
      <MovingToken
        text="arrancar()"
        width={66}
        time={time}
        showAt={at(1, 100)}
        hideAt={at(1, 1050)}
        stops={[
          { at: at(1, 300), x: 44, y: 63 },
          { at: at(1, 1100), x: action.x - 20, y: 63 }
        ]}
      />
      <HaloRect box={car} time={time} start={at(4, 200)} end={at(4, 700)} color={colors.success} keep />
    </VisualStoryFrame>
  );
}
