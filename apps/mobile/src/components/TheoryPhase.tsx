import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import type { LessonResponse } from "@learn/shared";
import { playFeedback } from "../feedback";
import { colors, motion, radii, spacing, typography } from "../theme";
import { AnimatedCard } from "./kit/AnimatedCard";
import { Pressable3D } from "./kit/Pressable3D";
import { Reveal } from "./kit/Reveal";
import { CardCode } from "./CardCode";
import { TryIt } from "./TryIt";
import { LessonImage } from "./visuals/LessonImage";
import { LessonVisual } from "./visuals/LessonVisual";
import { MascotLine, RobotMascot } from "./mascot/RobotMascot";
import { useMascotLine } from "./mascot/useMascotLine";

interface Props {
  lessonTitle: string;
  summary: string;
  cards?: NonNullable<LessonResponse["cards"]>;
  /** Drawings that came with the lesson. */
  scenes?: LessonResponse["scenes"];
  cardIndex: number;
  onCardIndexChange: (index: number) => void;
  onStartPractice: () => void;
}

/** Guided theory cards: one idea per card, tap navigation, no auto-advance. */
export function TheoryPhase({
  lessonTitle,
  summary,
  cards,
  scenes,
  cardIndex,
  onCardIndexChange,
  onStartPractice
}: Props) {
  const hasCards = Boolean(cards && cards.length > 0);
  const cardCount = cards?.length ?? 0;
  const safeIndex = hasCards ? Math.min(Math.max(cardIndex, 0), cardCount - 1) : 0;
  const card = hasCards ? cards![safeIndex] : undefined;
  const isFirst = !hasCards || safeIndex === 0;
  const isLast = !hasCards || safeIndex === cardCount - 1;
  const mascotLine = useMascotLine("reading", safeIndex);

  const goBack = () => {
    if (isFirst) return;
    playFeedback("tap");
    onCardIndexChange(safeIndex - 1);
  };

  const goNext = () => {
    playFeedback("tap");
    if (isLast) {
      onStartPractice();
      return;
    }
    onCardIndexChange(safeIndex + 1);
  };

  return (
    <View>
      <View style={styles.mascotRow}>
        <RobotMascot mood="thinking" size={46} still />
        <MascotLine>{mascotLine}</MascotLine>
      </View>
      {hasCards ? (
        <AnimatedCard key={`card-${safeIndex}`} style={styles.card}>
          <Reveal delay={0} slide={10}>
            <Text style={styles.phaseLabel}>
              TEORÍA · TARJETA {safeIndex + 1} DE {cardCount}
            </Text>
          </Reveal>
          <Reveal delay={motion.stagger.fast} slide={12}>
            <Text style={styles.cardTitle}>{card!.title}</Text>
          </Reveal>
          <Reveal delay={motion.stagger.normal} slide={12}>
            <Text style={styles.cardText}>{card!.text}</Text>
          </Reveal>
          {card!.code ? (
            <Reveal delay={motion.stagger.normal + motion.stagger.fast} slide={12}>
              <CardCode code={card!.code} output={card!.output} />
            </Reveal>
          ) : null}
          {card!.tryIt ? (
            <Reveal delay={motion.stagger.normal + motion.stagger.fast} slide={12}>
              <TryIt program={card!.tryIt.code} hint={card!.tryIt.hint} />
            </Reveal>
          ) : null}
          {card!.visual ? (
            <Reveal delay={motion.stagger.slow + motion.stagger.fast} slide={14} scale={0.97}>
              <LessonVisual visual={card!.visual} scenes={scenes} />
            </Reveal>
          ) : null}
          {card!.image ? (
            <Reveal delay={motion.stagger.slow + motion.stagger.fast} slide={14}>
              <LessonImage image={card!.image} />
            </Reveal>
          ) : null}
        </AnimatedCard>
      ) : (
        <AnimatedCard key="summary" style={styles.card}>
          <Reveal delay={0} slide={10}>
            <Text style={styles.phaseLabel}>TEORÍA</Text>
          </Reveal>
          <Reveal delay={motion.stagger.fast} slide={12}>
            <Text style={styles.cardTitle}>{lessonTitle}</Text>
          </Reveal>
          <Reveal delay={motion.stagger.normal} slide={12}>
            <Text style={styles.cardText}>{summary}</Text>
          </Reveal>
        </AnimatedCard>
      )}

      {hasCards && cardCount > 1 ? (
        <View style={styles.dots} accessibilityRole="tablist">
          {Array.from({ length: cardCount }, (_, index) => {
            const active = index === safeIndex;
            return (
              <Pressable
                key={index}
                onPress={() => {
                  if (index === safeIndex) return;
                  playFeedback("tap");
                  onCardIndexChange(index);
                }}
                accessibilityRole="button"
                accessibilityLabel={`Ir a la tarjeta ${index + 1}`}
                accessibilityState={{ selected: active }}
                hitSlop={6}
                style={styles.dotButton}
              >
                <View style={[styles.dot, active && styles.dotActive]} />
              </Pressable>
            );
          })}
        </View>
      ) : null}

      <View style={styles.navRow}>
        <Pressable3D
          label="← Anterior"
          variant="secondary"
          size="md"
          onPress={goBack}
          disabled={isFirst}
          style={styles.navButton}
        />
        <Pressable3D
          label={isLast ? "A practicar" : "Siguiente →"}
          variant="primary"
          size="md"
          onPress={goNext}
          style={styles.navButton}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mascotRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    marginBottom: spacing.md
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radii.xl,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.xl,
    marginBottom: spacing.lg,
    gap: spacing.md
  },
  phaseLabel: {
    ...typography.label,
    color: colors.primaryBright
  },
  cardTitle: {
    ...typography.title,
    color: colors.text
  },
  cardText: {
    ...typography.body,
    color: colors.textSoft
  },
  dots: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
    marginBottom: spacing.lg
  },
  dotButton: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.xxs
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: radii.pill,
    backgroundColor: colors.border
  },
  dotActive: {
    width: 22,
    backgroundColor: colors.accent
  },
  navRow: {
    flexDirection: "row",
    gap: spacing.md,
    marginBottom: spacing.md
  },
  navButton: { flex: 1 }
});
