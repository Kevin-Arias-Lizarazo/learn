import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { colors, spacing, typography } from "../../theme";
import { Pressable3D } from "../kit/Pressable3D";
import { Sheet } from "../section/Sheet";

interface Props {
  visible: boolean;
  onStay: () => void;
  onLeave: () => void;
}

/** Confirmation before leaving an exam: the attempt stays open. */
export function LeaveExamDialog({ visible, onStay, onLeave }: Props) {
  return (
    <Sheet visible={visible} onClose={onStay} side="bottom" title="¿Salir del examen?">
      <View style={styles.content}>
        <Text style={styles.text}>
          Tu intento queda abierto: podés continuarlo más tarde desde el menú rápido
          de la sección.
        </Text>
        <Pressable3D
          label="Seguir en el examen"
          size="lg"
          onPress={onStay}
          style={styles.button}
        />
        <Pressable3D
          label="Salir"
          variant="secondary"
          onPress={onLeave}
          style={styles.button}
        />
      </View>
    </Sheet>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingBottom: spacing.lg,
    gap: spacing.sm
  },
  text: {
    ...typography.body,
    color: colors.textSoft,
    marginBottom: spacing.sm
  },
  button: { marginTop: spacing.xs }
});
