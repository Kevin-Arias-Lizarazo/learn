import React from "react";
import Animated, { useAnimatedProps, type SharedValue } from "react-native-reanimated";
import { G, Path } from "react-native-svg";
import { colors } from "../../theme";
import { dashArray, lineLength } from "../../visuals/geometry";
import type { VisualBox } from "../../visuals/layout";
import { SCENES, type SceneVisualId } from "../../visuals/scenes";
import type { Tone } from "../../visuals/scenes/scene";
import { ChangingValue, FlowLine, MovingToken } from "./MotionParts";
import { useVisualStory, VisualStoryFrame, windowProgress } from "./story";
import { FadeText, HaloRect, RevealRect } from "./VisualParts";

const AnimatedG = Animated.createAnimatedComponent(G);
const AnimatedPath = Animated.createAnimatedComponent(Path);
const toneColor = (tone: Tone | undefined, normal: string) => (tone ? colors[tone] : normal);

/** Opacity steps of one box and its texts. */
function Fading({
  time,
  steps,
  children
}: {
  time: SharedValue<number>;
  steps: readonly { start: number; end: number; to: number }[];
  children: React.ReactNode;
}) {
  const props = useAnimatedProps(() => {
    let opacity = 1;
    for (const step of steps) {
      opacity += (step.to - opacity) * windowProgress(time.value, step.start, step.end);
    }
    return { opacity };
  });
  return <AnimatedG animatedProps={props}>{children}</AnimatedG>;
}

/** Question of a process map: a rhombus whose outline draws itself. */
function RevealDiamond({
  box,
  color,
  time,
  start,
  end
}: {
  box: VisualBox;
  color: string;
  time: SharedValue<number>;
  start: number;
  end: number;
}) {
  const [cx, cy] = [box.x + box.w / 2, box.y + box.h / 2];
  const length = 4 * lineLength(cx, box.y, box.x + box.w, cy);
  const props = useAnimatedProps(() => {
    const p = windowProgress(time.value, start, end);
    return { opacity: p > 0 ? 1 : 0, strokeDashoffset: length * (1 - p) };
  });
  return (
    <AnimatedPath
      d={`M ${cx} ${box.y} L ${box.x + box.w} ${cy} L ${cx} ${box.y + box.h} L ${box.x} ${cy} Z`}
      fill={colors.surface}
      stroke={color}
      strokeWidth={2}
      strokeLinejoin="round"
      strokeDasharray={dashArray(length)}
      animatedProps={props}
    />
  );
}

/** Draws any scene written as data. Order: boxes, lights, lines, texts, tokens. */
function SceneVisual({ id, replayKey }: { id: SceneVisualId; replayKey: number }) {
  const scene = SCENES[id];
  const story = useVisualStory(scene.spec, replayKey);
  const { time, ambient } = story;
  const fading = (target: string | undefined, key: string, child: React.ReactElement) => {
    const steps = target ? scene.fades[target] : undefined;
    return steps ? (
      <Fading key={key} time={time} steps={steps}>
        {child}
      </Fading>
    ) : (
      <React.Fragment key={key}>{child}</React.Fragment>
    );
  };
  const lights = (kept: boolean) =>
    scene.lights
      .filter((item) => item.keep === kept)
      .map((item) => (
        <HaloRect
          key={`${item.box.id}-${item.start}`}
          box={item.box}
          time={time}
          start={item.start}
          end={item.end}
          color={toneColor(item.tone, colors.accent)}
          keep={kept}
        />
      ));

  return (
    <VisualStoryFrame story={story} label={scene.spec.label}>
      {scene.boxes.map((item) =>
        fading(
          item.box.id,
          `box-${item.box.id}`,
          item.shape === "diamond" ? (
            <RevealDiamond box={item.box} color={toneColor(item.tone, colors.border)} time={time} start={item.start} end={item.end} />
          ) : (
          <RevealRect
            box={item.box}
            rx={item.shape === "oval" ? item.box.h / 2 : Math.min(12, item.box.h / 3)}
            stroke={toneColor(item.tone, colors.border)}
            time={time}
            ambient={ambient}
            start={item.start}
            end={item.end}
          />
          )
        )
      )}
      {lights(false)}
      {scene.links.map((item) =>
        fading(
          item.id,
          `link-${item.id}-${item.start}`,
          <FlowLine
          from={item.from}
          to={item.to}
          color={toneColor(item.tone, colors.accent)}
          time={time}
          start={item.start}
          end={item.end}
          arrow={item.arrow}
        />
        )
      )}
      {scene.texts.map(({ text, start, end, tone }) =>
        fading(
          scene.fades[text.id!] ? text.id : text.box,
          `text-${text.id}`,
          <FadeText
            x={text.x}
            y={text.y}
            fontSize={text.fontSize}
            textAnchor={text.anchor}
            fill={toneColor(tone, colors.text)}
            time={time}
            start={start}
            end={end}>
            {text.text}
          </FadeText>
        )
      )}
      {scene.values.map(({ text, steps }) =>
        fading(
          scene.fades[text.id!] ? text.id : text.box,
          `value-${text.id}`,
          <ChangingValue
            x={text.x}
            y={text.y}
            fontSize={text.fontSize}
            time={time}
            steps={steps.map((step) => ({ at: step.at, text: step.text, color: toneColor(step.tone, colors.text) }))}
          />
        )
      )}
      {scene.tokens.map((item) => (
        <MovingToken
          key={`${item.text}-${item.start}-${item.stops[0]!.x}-${item.stops[0]!.y}`}
          text={item.text}
          width={item.width}
          stops={item.stops}
          color={toneColor(item.tone, colors.accent)}
          time={time}
          showAt={item.start}
          hideAt={item.hideAt}
        />
      ))}
      {lights(true)}
    </VisualStoryFrame>
  );
}

/** One component per scene, for the registry of `LessonVisual`. */
export const SCENE_COMPONENTS = Object.fromEntries(
  (Object.keys(SCENES) as SceneVisualId[]).map((id) => [
    id,
    ({ replayKey }: { replayKey: number }) => <SceneVisual id={id} replayKey={replayKey} />
  ])
) as Record<SceneVisualId, React.ComponentType<{ replayKey: number }>>;
