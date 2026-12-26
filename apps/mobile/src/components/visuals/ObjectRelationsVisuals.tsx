import React from "react";
import { VISUAL_SPECS } from "../../visuals/specs";
import { useVisualStory, VisualStoryFrame } from "./story";

interface VisualProps {
  replayKey: number;
}

export function InheritTreeVisual({ replayKey }: VisualProps) {
  const spec = VISUAL_SPECS["inherit-tree"];
  const story = useVisualStory(spec, replayKey);
  // Script: odd/tasks/learn-objects.md, "inherit-tree".
  return <VisualStoryFrame story={story} label={spec.label}>{null}</VisualStoryFrame>;
}

export function OverrideActionVisual({ replayKey }: VisualProps) {
  const spec = VISUAL_SPECS["override-action"];
  const story = useVisualStory(spec, replayKey);
  // Script: odd/tasks/learn-objects.md, "override-action".
  return <VisualStoryFrame story={story} label={spec.label}>{null}</VisualStoryFrame>;
}

export function SameMessageVisual({ replayKey }: VisualProps) {
  const spec = VISUAL_SPECS["same-message"];
  const story = useVisualStory(spec, replayKey);
  // Script: odd/tasks/learn-objects.md, "same-message".
  return <VisualStoryFrame story={story} label={spec.label}>{null}</VisualStoryFrame>;
}

export function ContractCheckVisual({ replayKey }: VisualProps) {
  const spec = VISUAL_SPECS["contract-check"];
  const story = useVisualStory(spec, replayKey);
  // Script: odd/tasks/learn-objects.md, "contract-check".
  return <VisualStoryFrame story={story} label={spec.label}>{null}</VisualStoryFrame>;
}

export function ResponsibilitySplitVisual({ replayKey }: VisualProps) {
  const spec = VISUAL_SPECS["responsibility-split"];
  const story = useVisualStory(spec, replayKey);
  // Script: odd/tasks/learn-objects.md, "responsibility-split".
  return <VisualStoryFrame story={story} label={spec.label}>{null}</VisualStoryFrame>;
}

export function CompositionSwapVisual({ replayKey }: VisualProps) {
  const spec = VISUAL_SPECS["composition-swap"];
  const story = useVisualStory(spec, replayKey);
  // Script: odd/tasks/learn-objects.md, "composition-swap".
  return <VisualStoryFrame story={story} label={spec.label}>{null}</VisualStoryFrame>;
}
