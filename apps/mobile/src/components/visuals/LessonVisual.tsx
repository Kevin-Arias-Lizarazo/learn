import React, { useState } from "react";
import { SCENE_COMPONENTS } from "./SceneVisual";
import { Pressable, StyleSheet, Text, View } from "react-native";
import type { LessonCardVisual } from "@learn/shared";
import { markUserGesture } from "../../audio/service";
import { colors, radii, spacing, typography } from "../../theme";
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

const VISUALS: Record<LessonCardVisual, VisualComponent> = {
  ...SCENE_COMPONENTS,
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

/** Renders a card diagram story with replay; pause lives in the diagram frame. */
export function LessonVisual({ visual }: { visual: LessonCardVisual }) {
  const [replayKey, setReplayKey] = useState(0);
  const Visual = VISUALS[visual];
  return (
    <View style={styles.wrapper}>
      <Visual replayKey={replayKey} />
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
