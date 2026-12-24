import React, { useEffect, type ReactNode } from "react";
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View
} from "react-native";
import Animated, {
  cancelAnimation,
  interpolate,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSpring
} from "react-native-reanimated";
import { colors, motion, radii, spacing, typography } from "../../theme";

interface Props {
  visible: boolean;
  onClose: () => void;
  side?: "left" | "bottom";
  title: string;
  children: ReactNode;
}

/** Accessible sheet: slides from the left or bottom; reduced motion shows it in place. */
export function Sheet({ visible, onClose, side = "bottom", title, children }: Props) {
  const reduced = useReducedMotion();
  const progress = useSharedValue(0);

  useEffect(() => {
    cancelAnimation(progress);
    if (reduced) {
      progress.value = visible ? 1 : 0;
      return;
    }
    if (visible) {
      progress.value = 0;
      progress.value = withSpring(1, motion.spring.gentle);
    } else {
      progress.value = 0;
    }
    return () => {
      cancelAnimation(progress);
    };
  }, [visible, reduced, progress]);

  const backdropStyle = useAnimatedStyle(() => ({
    opacity: interpolate(progress.value, [0, 1], [0, 1])
  }));

  const panelStyle = useAnimatedStyle(() => ({
    transform:
      side === "left"
        ? [{ translateX: interpolate(progress.value, [0, 1], [-380, 0]) }]
        : [{ translateY: interpolate(progress.value, [0, 1], [460, 0]) }]
  }));

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <View style={[styles.root, side === "left" ? styles.rootLeft : styles.rootBottom]}>
        <Animated.View style={[StyleSheet.absoluteFill, styles.backdrop, backdropStyle]}>
          <Pressable
            onPress={onClose}
            accessible={false}
            style={StyleSheet.absoluteFill}
            focusable={false}
          />
        </Animated.View>
        <Animated.View
          accessibilityViewIsModal
          style={[
            styles.panel,
            side === "left" ? styles.panelLeft : styles.panelBottom,
            panelStyle
          ]}
        >
          <View style={styles.header}>
            <Text style={styles.title} accessibilityRole="header" numberOfLines={2}>
              {title}
            </Text>
            <Pressable
              onPress={onClose}
              focusable
              accessibilityRole="button"
              accessibilityLabel="Cerrar"
              hitSlop={8}
              style={styles.closeButton}
            >
              <Text style={styles.closeText}>Cerrar</Text>
            </Pressable>
          </View>
          <View style={styles.body}>{children}</View>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  rootLeft: { justifyContent: "center", alignItems: "flex-start" },
  rootBottom: { justifyContent: "flex-end", alignItems: "center" },
  backdrop: {
    backgroundColor: colors.overlay
  },
  panel: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    overflow: "hidden"
  },
  panelLeft: {
    height: "100%",
    width: "86%",
    maxWidth: 348,
    borderTopRightRadius: radii.xl,
    borderBottomRightRadius: radii.xl,
    paddingTop: spacing.xxxl,
    paddingBottom: spacing.xl
  },
  panelBottom: {
    width: "100%",
    maxWidth: 560,
    maxHeight: "88%",
    borderTopLeftRadius: radii.xl,
    borderTopRightRadius: radii.xl,
    paddingTop: spacing.sm,
    paddingBottom: spacing.xl
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderSoft
  },
  title: {
    ...typography.subtitle,
    color: colors.text,
    flex: 1
  },
  closeButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radii.pill,
    backgroundColor: colors.surfaceRaised,
    borderWidth: 1,
    borderColor: colors.border,
    minHeight: 36,
    justifyContent: "center"
  },
  closeText: {
    ...typography.caption,
    color: colors.textSoft
  },
  body: {
    flexShrink: 1,
    minHeight: 0,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md
  }
});
