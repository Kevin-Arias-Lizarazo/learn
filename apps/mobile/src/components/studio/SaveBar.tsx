import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { copyText } from "../../studio/copyText";
import { MAX_CREATIONS } from "../../studio/creations";
import type { Work, WorkState } from "../../studio/desk";
import { colors, spacing, typography } from "../../theme";
import { Pressable3D } from "../kit/Pressable3D";

const PROBLEMS = {
  room: "No hay lugar para guardar en este dispositivo.",
  full: `Ya tenés ${MAX_CREATIONS} creaciones, que son las que entran. Borrá alguna para guardar esta.`
};

/** What cannot be missed about a creation: that it is not saved, or that it changed in another tab. */
export function SaveBar({ work, shown }: { work: Work; shown: WorkState }) {
  const [said, setSaid] = useState<string | null>(null);
  const { save, problem = "room", notice, code } = shown;
  const isFailed = save === "failed";

  const copy = async () => {
    setSaid((await copyText(code)) ? "Texto copiado." : "No se pudo copiar. Seleccionalo en el editor y copialo a mano.");
  };
  const retry = async () => {
    setSaid(null);
    if (!(await work.flush())) setSaid("Todavía no se pudo guardar.");
  };

  return (
    <View role="alert" accessibilityLiveRegion="assertive">
      {isFailed ? (
        <View style={[styles.bar, styles.failed]}>
          <Text style={styles.title}>{PROBLEMS[problem]}</Text>
          <Text style={styles.text}>Lo que escribiste sigue acá mientras no cierres la aplicación.</Text>
          <View style={styles.buttons}>
            <Pressable3D label="Copiar el texto" size="sm" onPress={() => void copy()} />
            <Pressable3D label="Probar de nuevo" size="sm" variant="secondary" onPress={() => void retry()} />
          </View>
          {said ? <Text style={styles.text}>{said}</Text> : null}
        </View>
      ) : null}
      {notice ? (
        <View style={styles.bar}>
          <Text style={styles.text}>{notice}</Text>
          <View style={styles.buttons}>
            <Pressable3D label="Entendido" size="sm" variant="secondary" onPress={work.dismiss} />
          </View>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    gap: spacing.xs,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    backgroundColor: colors.surfaceRaised,
    borderBottomWidth: 1,
    borderBottomColor: colors.border
  },
  failed: { backgroundColor: colors.dangerSoft, borderBottomColor: colors.danger, borderBottomWidth: 2 },
  title: { ...typography.bodyStrong, color: colors.text },
  text: { ...typography.caption, color: colors.textSoft },
  buttons: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm, paddingVertical: spacing.xs }
});
