import React, { useContext, useRef, useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { MAX_TITLE, cleanTitle, sizeLabel, type Creation } from "../../studio/creations";
import { colors, radii, spacing, typography } from "../../theme";
import { Pressable3D } from "../kit/Pressable3D";
import { WritingContext } from "../WritingScroll";

interface Props {
  creation: Creation;
  onOpen: () => void;
  onRename: (title: string) => void;
  onDuplicate: () => void;
  onDelete: () => void;
}

/** One creation of the list, with what can be done with it. */
export function CreationCard({ creation, onOpen, onRename, onDuplicate, onDelete }: Props) {
  const writing = useContext(WritingContext);
  const card = useRef<React.ComponentRef<typeof View>>(null);
  const [mode, setMode] = useState<"closed" | "actions" | "rename" | "delete">("closed");
  const [draft, setDraft] = useState("");
  const { title, code } = creation;
  const close = () => setMode("closed");

  const rename = () => {
    if (cleanTitle(draft) === "") return;
    onRename(draft);
    close();
  };

  return (
    <View ref={card} collapsable={false} style={styles.card}>
      <View style={styles.row}>
        <Pressable
          onPress={onOpen}
          focusable
          accessibilityRole="button"
          accessibilityLabel={`Abrir ${title}. ${sizeLabel(code)}`}
          style={({ pressed }) => [styles.open, pressed && styles.pressed]}
        >
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.detail}>{sizeLabel(code)}</Text>
        </Pressable>
        <Pressable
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
            onPress={() => {
              setDraft(title);
              setMode("rename");
            }}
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
        <View style={styles.under}>
          <TextInput
            value={draft}
            onChangeText={setDraft}
            maxLength={MAX_TITLE}
            autoFocus
            selectTextOnFocus
            returnKeyType="done"
            onSubmitEditing={rename}
            onFocus={() => card.current && writing?.follow({ editor: card.current, top: 0, height: 190 })}
            onBlur={() => writing?.follow(null)}
            accessibilityLabel="Nombre de la creación"
            style={styles.input}
          />
          <View style={styles.actions}>
            <Pressable3D label="Guardar" onPress={rename} disabled={cleanTitle(draft) === ""} />
            <Pressable3D label="Cancelar" variant="secondary" onPress={close} />
          </View>
        </View>
      ) : null}
      {mode === "delete" ? (
        <View style={styles.under}>
          <Text accessibilityLiveRegion="polite" style={styles.question}>
            ¿Borrar «{title}»? No se puede recuperar.
          </Text>
          <View style={styles.actions}>
            <Pressable3D label="Sí, borrar" variant="secondary" onPress={onDelete} textStyle={styles.danger} />
            <Pressable3D label="Cancelar" variant="secondary" onPress={close} />
          </View>
        </View>
      ) : null}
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
  question: { ...typography.body, color: colors.text, paddingHorizontal: spacing.md },
  input: {
    ...typography.body,
    minHeight: 48,
    marginHorizontal: spacing.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    color: colors.text,
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    borderWidth: 1.5,
    borderColor: colors.accent
  }
});
