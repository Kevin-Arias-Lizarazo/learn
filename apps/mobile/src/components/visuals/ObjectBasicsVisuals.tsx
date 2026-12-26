import React from "react";
import { VISUAL_SPECS } from "../../visuals/specs";
import { useVisualStory, VisualStoryFrame } from "./story";

interface VisualProps {
  replayKey: number;
}

export function ClassMoldVisual({ replayKey }: VisualProps) {
  const spec = VISUAL_SPECS["class-mold"];
  const story = useVisualStory(spec, replayKey);
  // Script: odd/tasks/learn-objects.md, "class-mold".
  return <VisualStoryFrame story={story} label={spec.label}>{null}</VisualStoryFrame>;
}

export function OwnStateVisual({ replayKey }: VisualProps) {
  const spec = VISUAL_SPECS["own-state"];
  const story = useVisualStory(spec, replayKey);
  // Script: odd/tasks/learn-objects.md, "own-state".
  return <VisualStoryFrame story={story} label={spec.label}>{null}</VisualStoryFrame>;
}

export function MethodCallVisual({ replayKey }: VisualProps) {
  const spec = VISUAL_SPECS["method-call"];
  const story = useVisualStory(spec, replayKey);
  // Script: odd/tasks/learn-objects.md, "method-call".
  return <VisualStoryFrame story={story} label={spec.label}>{null}</VisualStoryFrame>;
}

export function ConstructorBuildVisual({ replayKey }: VisualProps) {
  const spec = VISUAL_SPECS["constructor-build"];
  const story = useVisualStory(spec, replayKey);
  // Script: odd/tasks/learn-objects.md, "constructor-build".
  return <VisualStoryFrame story={story} label={spec.label}>{null}</VisualStoryFrame>;
}

export function CapsuleGuardVisual({ replayKey }: VisualProps) {
  const spec = VISUAL_SPECS["capsule-guard"];
  const story = useVisualStory(spec, replayKey);
  // Script: odd/tasks/learn-objects.md, "capsule-guard".
  return <VisualStoryFrame story={story} label={spec.label}>{null}</VisualStoryFrame>;
}

export function HasAVisual({ replayKey }: VisualProps) {
  const spec = VISUAL_SPECS["has-a"];
  const story = useVisualStory(spec, replayKey);
  // Script: odd/tasks/learn-objects.md, "has-a".
  return <VisualStoryFrame story={story} label={spec.label}>{null}</VisualStoryFrame>;
}
