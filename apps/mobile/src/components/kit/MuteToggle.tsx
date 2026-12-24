import React, { useState } from "react";
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { markUserGesture } from "../../audio/service";
import { SoundPicker } from "../sound/SoundPicker";
import { colors, radii, spacing, typography } from "../../theme";

/**
 * Compact lesson-header sound button: opens the full sound picker in a modal.
 * Kept under the same `SoundControls` export so existing screens keep working.
 */
export function SoundControls() {
  const [open, setOpen] = useState(false);

  const close = () => setOpen(false);

  return (
    <>
      <Pressable
        onPress={() => {
          markUserGesture();
          setOpen(true);
        }}
        accessibilityRole="button"
        role="button"
        accessibilityLabel="Sonido"
        aria-label="Sonido"
        accessibilityState={{ expanded: open }}
        focusable
        tabIndex={0}
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      >
        <Text style={styles.buttonIcon}>♪</Text>
        <Text style={styles.buttonLabel}>Sonido</Text>
      </Pressable>

      <Modal
        visible={open}
        transparent
        animationType="fade"
        onRequestClose={close}
      >
        <View style={styles.modalRoot}>
          <Pressable
            onPress={close}
            accessibilityRole="button"
            accessibilityLabel="Cerrar sonido"
            style={styles.backdrop}
          />
          <View
            style={styles.sheet}
            accessibilityViewIsModal
            aria-modal
          >
            <View style={styles.sheetBar}>
              <Pressable
                onPress={close}
                accessibilityRole="button"
                role="button"
                accessibilityLabel="Cerrar"
                focusable
                tabIndex={0}
                style={({ pressed }) => [styles.closeButton, pressed && styles.pressed]}
              >
                <Text style={styles.closeLabel}>Cerrar</Text>
              </Pressable>
            </View>
            <ScrollView
              style={styles.sheetScroll}
              contentContainerStyle={styles.sheetContent}
              keyboardShouldPersistTaps="handled"
            >
              <SoundPicker />
            </ScrollView>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: colors.borderSoft,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    minHeight: 32
  },
  pressed: {
    opacity: 0.78
  },
  buttonIcon: {
    ...typography.caption,
    color: colors.accent
  },
  buttonLabel: {
    ...typography.caption,
    fontSize: 11,
    lineHeight: 14,
    color: colors.text
  },
  modalRoot: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: spacing.lg,
    backgroundColor: colors.overlay
  },
  backdrop: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0
  },
  sheet: {
    width: "100%",
    maxWidth: 460,
    maxHeight: "86%",
    borderRadius: radii.xl,
    backgroundColor: colors.bgGlow,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: "hidden"
  },
  sheetBar: {
    flexDirection: "row",
    justifyContent: "flex-end",
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm
  },
  closeButton: {
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: colors.borderSoft,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    minHeight: 30,
    justifyContent: "center"
  },
  closeLabel: {
    ...typography.caption,
    color: colors.textSoft
  },
  sheetScroll: {
    flexGrow: 0
  },
  sheetContent: {
    padding: spacing.md,
    paddingTop: spacing.xs
  }
});
