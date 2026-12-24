import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import {
  roadmapStateLabel,
  sheetAction,
  unlockRequirement,
  type RoadmapNode
} from "../../logic/roadmap";
import { colors, radii, spacing, typography } from "../../theme";
import { Pressable3D } from "../kit/Pressable3D";
import { ProgressBar } from "../kit/ProgressBar";
import { Sheet } from "../section/Sheet";

interface Props {
  visible: boolean;
  node: RoadmapNode | null;
  nodes: readonly RoadmapNode[];
  onClose: () => void;
  onGoToStage: (stageId: string) => void;
}

const STATE_TEXT_COLOR: Record<RoadmapNode["state"], string> = {
  complete: colors.success,
  in_progress: colors.accent,
  available: colors.primaryBright,
  locked: colors.textDim,
  planned: colors.warning
};

/** Small sheet for one roadmap planet: description, requirement, progress and action. */
export function RoadmapSheet({
  visible,
  node,
  nodes,
  onClose,
  onGoToStage
}: Props) {
  if (!node) {
    return (
      <Sheet visible={visible} onClose={onClose} title="Sección">
        <View />
      </Sheet>
    );
  }

  const requirement = unlockRequirement(node, nodes);
  const action = sheetAction(node, nodes);
  const playable = node.kind === "stage";
  const stateLabel = roadmapStateLabel(node.state);
  const isLocked = node.state === "locked";
  const isPlanned = node.state === "planned";

  return (
    <Sheet visible={visible} onClose={onClose} side="bottom" title={node.title}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View
          style={[
            styles.stateBadge,
            { borderColor: STATE_TEXT_COLOR[node.state] }
          ]}
        >
          <Text
            style={[
              styles.stateBadgeText,
              { color: STATE_TEXT_COLOR[node.state] }
            ]}
          >
            {stateLabel}
          </Text>
        </View>

        <Text style={styles.description}>{node.description}</Text>

        <View style={styles.block}>
          <Text style={styles.blockLabel}>Qué necesita</Text>
          <Text style={styles.requirement}>{requirement}</Text>
        </View>

        {playable ? (
          <View style={styles.block}>
            <Text style={styles.blockLabel}>Progreso</Text>
            <Text style={styles.progressText}>
              {node.completedLessons} de {node.totalLessons} fases ·{" "}
              {node.percent}%
            </Text>
            <ProgressBar
              value={node.percent / 100}
              height={10}
              accessibilityLabel={`Progreso de ${node.title}`}
              accessibilityValue={{
                min: 0,
                max: 100,
                now: node.percent,
                text: `${node.completedLessons} de ${node.totalLessons} fases`
              }}
            />
          </View>
        ) : null}

        {isLocked ? (
          <Text style={styles.explanation}>
            Todavía está bloqueada. Completá lo que falta para abrirla.
          </Text>
        ) : null}
        {isPlanned ? (
          <Text style={styles.explanation}>
            Próximamente: todavía no está disponible para jugar. Vamos a abrirla
            cuando estén listas las secciones anteriores.
          </Text>
        ) : null}

        {action ? (
          <Pressable3D
            label={action.label}
            size="lg"
            onPress={() => onGoToStage(action.targetStageId)}
            style={styles.action}
          />
        ) : null}
      </ScrollView>
    </Sheet>
  );
}

const styles = StyleSheet.create({
  scroll: { flexShrink: 1, minHeight: 0 },
  content: { paddingBottom: spacing.md, gap: spacing.md },
  stateBadge: {
    alignSelf: "flex-start",
    borderRadius: radii.pill,
    borderWidth: 1,
    backgroundColor: colors.surfaceRaised,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs
  },
  stateBadgeText: {
    ...typography.caption,
    fontSize: 12,
    fontWeight: "800"
  },
  description: {
    ...typography.body,
    fontSize: 15,
    lineHeight: 22,
    color: colors.textSoft
  },
  block: {
    backgroundColor: colors.surfaceRaised,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    gap: spacing.xs
  },
  blockLabel: {
    ...typography.label,
    fontSize: 11,
    color: colors.textDim
  },
  requirement: {
    ...typography.bodyStrong,
    fontSize: 15,
    lineHeight: 21,
    color: colors.text
  },
  progressText: {
    ...typography.caption,
    color: colors.textMuted
  },
  explanation: {
    ...typography.caption,
    color: colors.textMuted,
    lineHeight: 19
  },
  action: { marginTop: spacing.xs }
});
