import React, { useEffect, useRef, useState, type Ref } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { sizeLabel } from "../../studio/creations";
import type { Listed } from "../../studio/desk";
import { colors, radii, spacing, typography } from "../../theme";
import { Pressable3D } from "../kit/Pressable3D";
import { focusOn } from "./focusOn";
import { TitleEditor } from "./TitleEditor";

interface Props {
  creation: Listed;
  /** What happened with what was asked to it. */
  news?: { text: string; isProblem: boolean };
  openRef?: Ref<React.ComponentRef<typeof View>>;
  onOpen: () => void;
  /** Rejects when it could not be changed. */
  onRename: (title: string) => Promise<void>;
  onDuplicate: () => void;
  onDelete: () => void;
}

/** One creation of the list, with what can be done with it. */
export function CreationCard({ creation, news, openRef, onOpen, onRename, onDuplicate, onDelete }: Props) {
  const options = useRef<React.ComponentRef<typeof View>>(null);
  const cancel = useRef<React.ComponentRef<typeof View>>(null);
  const [mode, setMode] = useState<"closed" | "actions" | "rename" | "delete">("closed");
  const { title, code, isUnsaved } = creation;
  /** What was pressed is not there any more: the focus goes back to where it started. */
  const close = () => {
    setMode("closed");
    focusOn(options.current);
  };
  // The answer that changes nothing.
  useEffect(() => {
    if (mode === "delete") focusOn(cancel.current);
  }, [mode]);

  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <Pressable
          ref={openRef}
          onPress={onOpen}
          focusable
          accessibilityRole="button"
          accessibilityLabel={`Abrir ${title}. ${sizeLabel(code)}${isUnsaved ? ". Sin guardar" : ""}`}
          style={({ pressed }) => [styles.open, pressed && styles.pressed]}
        >
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.detail}>{sizeLabel(code)}</Text>
          {isUnsaved ? <Text style={styles.unsaved}>Sin guardar: abrila para probar de nuevo</Text> : null}
        </Pressable>
        <Pressable
          ref={options}
          onPress={() => setMode(mode === "closed" ? "actions" : "closed")}
          focusable
          accessibilityRole="button"
          accessibilityLabel={`Opciones de ${title}`}
          accessibilityState={{ expanded: mode !== "closed" }}
          aria-expanded={mode !== "closed"}
          style={({ pressed }) => [styles.more, pressed && styles.pressed]}
        >
          <Text style={styles.moreText}>⋯</Text>
        </Pressable>
      </View>
      {mode === "actions" ? (
        <View style={styles.actions}>
          <Pressable3D
            label="Cambiar nombre"
            variant="secondary"
            onPress={() => setMode("rename")}
          />
          <Pressable3D
            label="Duplicar"
            variant="secondary"
            onPress={() => {
              onDuplicate();
              close();
            }}
          />
          <Pressable3D label="Borrar" variant="secondary" onPress={() => setMode("delete")} textStyle={styles.danger} />
        </View>
      ) : null}
      {mode === "rename" ? (
        <TitleEditor title={title} onRename={onRename} onClose={close} />
      ) : null}
      {mode === "delete" ? (
        <View style={styles.under}>
          <Text accessibilityLiveRegion="polite" style={styles.question}>
            ¿Borrar «{title}»? No se puede recuperar.
          </Text>
          <View style={styles.actions}>
            <Pressable3D label="Sí, borrar" variant="secondary" onPress={onDelete} textStyle={styles.danger} />
            <Pressable3D ref={cancel} label="Cancelar" variant="secondary" onPress={close} />
          </View>
        </View>
      ) : null}
      <View role="alert" accessibilityLiveRegion="polite">
        {news ? <Text style={[styles.news, news.isProblem && styles.danger]}>{news.text}</Text> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceRaised,
    overflow: "hidden"
  },
  row: { flexDirection: "row", alignItems: "stretch" },
  open: { flex: 1, minWidth: 0, minHeight: 68, padding: spacing.md, gap: spacing.xxs, justifyContent: "center" },
  pressed: { backgroundColor: colors.surfacePressed },
  title: { ...typography.bodyStrong, color: colors.text },
  detail: { ...typography.caption, color: colors.textMuted },
  more: { width: 56, alignItems: "center", justifyContent: "center" },
  moreText: { ...typography.title, color: colors.textSoft },
  under: { gap: spacing.md },
  actions: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm, paddingHorizontal: spacing.md, paddingBottom: spacing.lg },
  danger: { color: colors.danger },
  unsaved: { ...typography.caption, color: colors.warning },
  news: { ...typography.caption, color: colors.success, paddingHorizontal: spacing.md, paddingBottom: spacing.md },
  question: { ...typography.body, color: colors.text, paddingHorizontal: spacing.md }
});
