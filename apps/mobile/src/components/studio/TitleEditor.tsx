import React, { useContext, useRef, useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";
import { cleanTitle, MAX_TITLE } from "../../studio/creations";
import { TitleTaken } from "../../studio/desk";
import { colors, radii, spacing, typography } from "../../theme";
import { Pressable3D } from "../kit/Pressable3D";
import { WritingContext } from "../WritingScroll";

interface Props {
  title: string;
  /** Rejects when the name could not be changed. */
  onRename: (title: string) => Promise<void>;
  /** It was changed, or left as it was. */
  onClose: () => void;
}

/** Where the name of a creation is changed; it stays open until the new one is good. */
export function TitleEditor({ title, onRename, onClose }: Props) {
  const writing = useContext(WritingContext);
  const box = useRef<React.ComponentRef<typeof View>>(null);
  const [draft, setDraft] = useState(title);
  const [problem, setProblem] = useState<string | null>(null);
  const isEmpty = cleanTitle(draft) === "";

  const rename = async () => {
    if (isEmpty) return;
    setProblem(null);
    try {
      await onRename(draft);
      onClose();
    } catch (cause) {
      setProblem(
        cause instanceof TitleTaken
          ? `Ya hay otra que se llama «${cause.title}». Probá con otro nombre.`
          : "No se pudo guardar el nombre en este dispositivo. Probá de nuevo."
      );
    }
  };

  return (
    <View ref={box} collapsable={false} style={styles.box}>
      <TextInput
        value={draft}
        onChangeText={setDraft}
        maxLength={MAX_TITLE}
        autoFocus
        selectTextOnFocus
        returnKeyType="done"
        submitBehavior="submit"
        onSubmitEditing={() => void rename()}
        onFocus={() => box.current && writing?.follow({ editor: box.current, top: 0, height: 190 })}
        onBlur={() => writing?.follow(null)}
        accessibilityLabel="Nombre de la creación"
        style={styles.input}
      />
      <View role="alert" accessibilityLiveRegion="polite">
        {problem ? <Text style={styles.problem}>{problem}</Text> : null}
      </View>
      <View style={styles.buttons}>
        <Pressable3D label="Guardar" onPress={() => void rename()} disabled={isEmpty} />
        <Pressable3D label="Cancelar" variant="secondary" onPress={onClose} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { gap: spacing.sm, paddingHorizontal: spacing.md, paddingBottom: spacing.lg },
  buttons: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm },
  problem: { ...typography.body, color: colors.danger },
  input: {
    ...typography.body,
    minHeight: 48,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    color: colors.text,
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    borderWidth: 1.5,
    borderColor: colors.accent
  }
});
