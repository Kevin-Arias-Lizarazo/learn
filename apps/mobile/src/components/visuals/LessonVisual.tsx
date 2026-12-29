import React, { useMemo, useState } from "react";
import { SceneVisual } from "./SceneVisual";
import { Pressable, StyleSheet, Text, View } from "react-native";
import type { LessonCardVisual, SceneSource, SceneVisualId } from "@learn/shared";
import { markUserGesture } from "../../audio/service";
import { colors, radii, spacing, typography } from "../../theme";
import { drawingFor } from "../../visuals/drawing";
import { AlgorithmStepsVisual, ScreenOutputVisual } from "./AlgorithmVisuals";
import {
  AlgorithmPropertiesVisual,
  GrowthCurvesVisual,
  StepCounterVisual,
  TestCasesVisual
} from "./AnalysisVisuals";
import { BoundaryEnvironmentVisual } from "./BoundaryEnvironmentVisual";
import { ConditionBranchVisual, RemainderVisual } from "./BranchVisuals";
import { NestedConditionVisual, NestedLoopsVisual } from "./ControlVisuals";
import {
  BinarySearchVisual,
  LinearSearchVisual,
  ListBoxesVisual,
  ListMaximumVisual,
  ListTraverseVisual
} from "./ListVisuals";
import { FeedbackLoopVisual } from "./FeedbackLoopVisual";
import {
  FunctionMachineVisual,
  FunctionParametersVisual,
  FunctionReturnVisual
} from "./FunctionVisuals";
import { InputProcessOutputVisual } from "./InputProcessOutputVisual";
import { KeyboardInputVisual, TrueFalseVisual } from "./InputVisuals";
import { AccumulatorVisual, LoopCountVisual, LoopWhileVisual } from "./LoopVisuals";
import { NestedSubsystemsVisual } from "./NestedSubsystemsVisual";
import {
  ArithmeticOperatorsVisual,
  LogicGatesVisual,
  OperatorPrecedenceVisual
} from "./OperatorVisuals";
import {
  CounterVisual,
  ProblemBreakdownVisual,
  TraceTableVisual
} from "./OutcomeVisuals";
import { PartsToSystemVisual } from "./PartsToSystemVisual";
import {
  DivideConquerVisual,
  RecursionStackVisual
} from "./RecursionVisuals";
import { SoftwareSystemVisual } from "./SoftwareSystemVisual";
import {
  BubbleSortVisual,
  InsertionSortVisual,
  SelectionSortVisual
} from "./SortVisuals";
import {
  EmergenceVisual,
  EntropyOrderVisual,
  EquifinalityVisual,
  HomeostasisVisual,
  SynergyVisual
} from "./SystemPropertyVisuals";
import {
  HowVsWhatVisual,
  ParadigmLensesVisual,
  ParadigmMixVisual,
  ProcedureReuseVisual,
  QueryFilterVisual,
  StateChangesVisual,
  StructuredBlocksVisual
} from "./ParadigmBasicsVisuals";
import {
  EventFlowVisual,
  FactsRulesVisual,
  FunctionPipelineVisual,
  ObjectMessageVisual,
  ObjectsCollaborateVisual,
  PureFunctionVisual,
  ReactiveCellsVisual
} from "./ParadigmStyleVisuals";
import {
  BlackBoxVisual,
  OpenClosedSystemVisual,
  ProcessMapVisual
} from "./SystemTypeVisuals";
import {
  AssignmentUpdateVisual,
  SwapValuesVisual,
  VariableBoxVisual
} from "./VariableVisuals";
import {
  CapsuleGuardVisual,
  ClassMoldVisual,
  ConstructorBuildVisual,
  HasAVisual,
  MethodCallVisual,
  OwnStateVisual
} from "./ObjectBasicsVisuals";
import {
  CompositionSwapVisual,
  ContractCheckVisual,
  InheritTreeVisual,
  OverrideActionVisual,
  ResponsibilitySplitVisual,
  SameMessageVisual
} from "./ObjectRelationsVisuals";

type VisualComponent = React.ComponentType<{ replayKey: number }>;
type ComponentVisualId = Exclude<LessonCardVisual, SceneVisualId>;

/** Drawings of the build that are not written as data. */
const VISUALS: Record<ComponentVisualId, VisualComponent> = {
  "parts-to-system": PartsToSystemVisual,
  "input-process-output": InputProcessOutputVisual,
  "feedback-loop": FeedbackLoopVisual,
  "boundary-environment": BoundaryEnvironmentVisual,
  "nested-subsystems": NestedSubsystemsVisual,
  "software-system": SoftwareSystemVisual,
  "algorithm-steps": AlgorithmStepsVisual,
  "screen-output": ScreenOutputVisual,
  "variable-box": VariableBoxVisual,
  "keyboard-input": KeyboardInputVisual,
  "assignment-update": AssignmentUpdateVisual,
  "swap-values": SwapValuesVisual,
  "true-false": TrueFalseVisual,
  "condition-branch": ConditionBranchVisual,
  remainder: RemainderVisual,
  "loop-while": LoopWhileVisual,
  "loop-count": LoopCountVisual,
  accumulator: AccumulatorVisual,
  synergy: SynergyVisual,
  emergence: EmergenceVisual,
  "entropy-order": EntropyOrderVisual,
  homeostasis: HomeostasisVisual,
  equifinality: EquifinalityVisual,
  "open-closed-system": OpenClosedSystemVisual,
  "black-box": BlackBoxVisual,
  "process-map": ProcessMapVisual,
  "arithmetic-operators": ArithmeticOperatorsVisual,
  "operator-precedence": OperatorPrecedenceVisual,
  "logic-gates": LogicGatesVisual,
  "nested-condition": NestedConditionVisual,
  "nested-loops": NestedLoopsVisual,
  "function-machine": FunctionMachineVisual,
  "function-parameters": FunctionParametersVisual,
  "function-return": FunctionReturnVisual,
  counter: CounterVisual,
  "trace-table": TraceTableVisual,
  "problem-breakdown": ProblemBreakdownVisual,
  "list-boxes": ListBoxesVisual,
  "list-traverse": ListTraverseVisual,
  "list-maximum": ListMaximumVisual,
  "linear-search": LinearSearchVisual,
  "binary-search": BinarySearchVisual,
  "selection-sort": SelectionSortVisual,
  "bubble-sort": BubbleSortVisual,
  "insertion-sort": InsertionSortVisual,
  "growth-curves": GrowthCurvesVisual,
  "step-counter": StepCounterVisual,
  "recursion-stack": RecursionStackVisual,
  "divide-conquer": DivideConquerVisual,
  "test-cases": TestCasesVisual,
  "algorithm-properties": AlgorithmPropertiesVisual,
  "state-changes": StateChangesVisual,
  "paradigm-lenses": ParadigmLensesVisual,
  "structured-blocks": StructuredBlocksVisual,
  "procedure-reuse": ProcedureReuseVisual,
  "how-vs-what": HowVsWhatVisual,
  "query-filter": QueryFilterVisual,
  "paradigm-mix": ParadigmMixVisual,
  "class-mold": ClassMoldVisual,
  "own-state": OwnStateVisual,
  "method-call": MethodCallVisual,
  "constructor-build": ConstructorBuildVisual,
  "capsule-guard": CapsuleGuardVisual,
  "has-a": HasAVisual,
  "inherit-tree": InheritTreeVisual,
  "override-action": OverrideActionVisual,
  "same-message": SameMessageVisual,
  "contract-check": ContractCheckVisual,
  "responsibility-split": ResponsibilitySplitVisual,
  "composition-swap": CompositionSwapVisual,
  "object-message": ObjectMessageVisual,
  "objects-collaborate": ObjectsCollaborateVisual,
  "pure-function": PureFunctionVisual,
  "function-pipeline": FunctionPipelineVisual,
  "facts-rules": FactsRulesVisual,
  "event-flow": EventFlowVisual,
  "reactive-cells": ReactiveCellsVisual
};

interface Props {
  visual: string;
  /** Drawings that came with the lesson. */
  scenes?: Record<string, SceneSource>;
}

/** A drawing that fails leaves its card without it, never without the lesson. */
class DrawingBoundary extends React.Component<{ children: React.ReactNode }, { failed: boolean }> {
  override state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  override render() {
    return this.state.failed ? null : this.props.children;
  }
}

export function LessonVisual(props: Props) {
  return (
    <DrawingBoundary key={props.visual}>
      <Drawing {...props} />
    </DrawingBoundary>
  );
}

/** Renders a card diagram story with replay; pause lives in the diagram frame. */
function Drawing({ visual, scenes }: Props) {
  const [replayKey, setReplayKey] = useState(0);
  const drawing = useMemo(() => drawingFor(visual, scenes), [visual, scenes]);
  if (!drawing) return null;
  const Visual = VISUALS[visual as ComponentVisualId];
  return (
    <View style={styles.wrapper}>
      {drawing === "component" ? (
        <Visual replayKey={replayKey} />
      ) : (
        <SceneVisual scene={drawing} replayKey={replayKey} />
      )}
      <Pressable
        onPressIn={markUserGesture}
        onPress={() => setReplayKey((key) => key + 1)}
        accessibilityRole="button"
        accessibilityLabel="Repetir animación"
        style={styles.replay}
      >
        <Text style={styles.replayText}>↻ Repetir</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { gap: spacing.xs },
  replay: {
    alignSelf: "flex-end",
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    minHeight: 32,
    justifyContent: "center"
  },
  replayText: { ...typography.caption, color: colors.primaryBright }
});
