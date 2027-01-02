import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { colors, spacing, typography } from "../../theme";
import { Pressable3D } from "../kit/Pressable3D";
import { Sheet } from "../section/Sheet";

/** Asks before leaving a creation that could not be saved. */
export function LeaveCreationDialog({ visible, onStay, onLeave }: { visible: boolean; onStay: () => void; onLeave: () => void }) {
  return (
    <Sheet visible={visible} onClose={onStay} side="bottom" title="Tu creación no está guardada">
      <View style={styles.content}>
        <Text style={styles.text}>
          Si salís, la vas a encontrar en el Estudio mientras no cierres la aplicación. Si la cerrás, se pierde.
        </Text>
        <Pressable3D label="Quedarme" size="lg" onPress={onStay} />
        <Pressable3D label="Salir igual" variant="secondary" onPress={onLeave} />
      </View>
    </Sheet>
  );
}

const styles = StyleSheet.create({
  content: { paddingBottom: spacing.lg, gap: spacing.md },
  text: { ...typography.body, color: colors.textSoft }
});
