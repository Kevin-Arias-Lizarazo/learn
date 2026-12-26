import React from "react";
import { VISUAL_SPECS } from "../../visuals/specs";
import { useVisualStory, VisualStoryFrame } from "./story";

interface VisualProps {
  replayKey: number;
}

export function ObjectMessageVisual({ replayKey }: VisualProps) {
  const spec = VISUAL_SPECS["object-message"];
  const story = useVisualStory(spec, replayKey);
  // Script: odd/tasks/learn-paradigms.md, "object-message".
  return <VisualStoryFrame story={story} label={spec.label}>{null}</VisualStoryFrame>;
}

export function ObjectsCollaborateVisual({ replayKey }: VisualProps) {
  const spec = VISUAL_SPECS["objects-collaborate"];
  const story = useVisualStory(spec, replayKey);
  // Script: odd/tasks/learn-paradigms.md, "objects-collaborate".
  return <VisualStoryFrame story={story} label={spec.label}>{null}</VisualStoryFrame>;
}

export function PureFunctionVisual({ replayKey }: VisualProps) {
  const spec = VISUAL_SPECS["pure-function"];
  const story = useVisualStory(spec, replayKey);
  // Script: odd/tasks/learn-paradigms.md, "pure-function".
  return <VisualStoryFrame story={story} label={spec.label}>{null}</VisualStoryFrame>;
}

export function FunctionPipelineVisual({ replayKey }: VisualProps) {
  const spec = VISUAL_SPECS["function-pipeline"];
  const story = useVisualStory(spec, replayKey);
  // Script: odd/tasks/learn-paradigms.md, "function-pipeline".
  return <VisualStoryFrame story={story} label={spec.label}>{null}</VisualStoryFrame>;
}

export function FactsRulesVisual({ replayKey }: VisualProps) {
  const spec = VISUAL_SPECS["facts-rules"];
  const story = useVisualStory(spec, replayKey);
  // Script: odd/tasks/learn-paradigms.md, "facts-rules".
  return <VisualStoryFrame story={story} label={spec.label}>{null}</VisualStoryFrame>;
}

export function EventFlowVisual({ replayKey }: VisualProps) {
  const spec = VISUAL_SPECS["event-flow"];
  const story = useVisualStory(spec, replayKey);
  // Script: odd/tasks/learn-paradigms.md, "event-flow".
  return <VisualStoryFrame story={story} label={spec.label}>{null}</VisualStoryFrame>;
}

export function ReactiveCellsVisual({ replayKey }: VisualProps) {
  const spec = VISUAL_SPECS["reactive-cells"];
  const story = useVisualStory(spec, replayKey);
  // Script: odd/tasks/learn-paradigms.md, "reactive-cells".
  return <VisualStoryFrame story={story} label={spec.label}>{null}</VisualStoryFrame>;
}
