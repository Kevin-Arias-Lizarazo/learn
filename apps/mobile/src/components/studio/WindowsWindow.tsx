import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { useIsFocused } from "@react-navigation/native";
import { api } from "../../api";
import { createWindowsWindow, type WindowsState } from "../../studio/windowsWindow";
import { colors, spacing, typography } from "../../theme";
import { Pressable3D } from "../kit/Pressable3D";

/** How often an open window is asked whether it still is. */
const LOOK_MS = 1_500;

/** The last answer: with it, a screen that opens after another one does not move when its own arrives. */
let known: WindowsState | null = null;

/** Opens a program as a real window of Windows; nothing is seen where there cannot be one. */
export function WindowsWindow({ code, disabled = false }: { code: string; disabled?: boolean }) {
  const isSeen = useIsFocused();
  const [state, setState] = useState(known);
  const [native] = useState(() =>
    createWindowsWindow(api, (next) => {
      if (!next?.isBusy) known = next && { isOpen: next.isOpen, isBusy: false };
      setState(next);
    })
  );
  const isOpen = state?.isOpen ?? false;

  useEffect(() => {
    if (!isSeen) return;
    void native.look();
    return native.leave;
  }, [native, isSeen]);
  useEffect(() => {
    if (!isSeen || !isOpen) return;
    const clock = setInterval(() => void native.look(), LOOK_MS);
    return () => clearInterval(clock);
  }, [native, isSeen, isOpen]);

  if (!state) return null;
  const { isBusy, problem } = state;
  return (
    <View style={styles.box}>
      <View style={styles.buttons}>
        <Pressable3D
          label={isBusy && !isOpen ? "Abriendo…" : isOpen ? "Abrirla de nuevo" : "Abrir como ventana de Windows"}
          variant="secondary"
          onPress={() => void native.open(code)}
          disabled={disabled || isBusy}
          accessibilityHint="Abre tu programa en una ventana de esta computadora"
        />
        {isOpen ? <Pressable3D label="Cerrarla" variant="secondary" onPress={() => void native.close()} disabled={isBusy} /> : null}
      </View>
      <View accessibilityLiveRegion="polite">
        {isOpen ? <Text style={styles.open}>Hay una ventana abierta en Windows.</Text> : null}
        {problem ? (
          <Text role="alert" style={styles.problem}>
            {problem}
          </Text>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { gap: spacing.sm },
  buttons: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm },
  open: { ...typography.caption, color: colors.success },
  problem: { ...typography.body, color: colors.danger }
});
