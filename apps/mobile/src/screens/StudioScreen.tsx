import React, { useCallback, useRef, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../../App";
import { BackHeader } from "../components/BackHeader";
import { Pressable3D, Starfield } from "../components/kit";
import { CreationCard } from "../components/studio/CreationCard";
import { ExampleList } from "../components/studio/ExampleList";
import { WritingScroll } from "../components/WritingScroll";
import { playFeedback } from "../feedback";
import { savesDone } from "../logic/autosave";
import { MAX_CREATIONS, StudioFull, type Creation } from "../studio/creations";
import { studio } from "../studio/studio";
import { colors, screenBottom, spacing, typography } from "../theme";

type Props = NativeStackScreenProps<RootStackParamList, "Studio">;

/** What the learner made, and where to start something new. */
export default function StudioScreen({ navigation }: Props) {
  const [made, setMade] = useState<{ creations: Creation[]; damaged: number } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const isBusy = useRef(false);

  const load = useCallback(async () => {
    try {
      await savesDone();
      setMade(await studio.list());
      setError(null);
    } catch {
      setError("No se pudieron leer tus creaciones.");
    }
  }, []);
  // Also when coming back from one of them.
  useFocusEffect(
    useCallback(() => {
      void load();
    }, [load])
  );

  const goBack = () => {
    if (navigation.canGoBack()) navigation.goBack();
    else navigation.replace("Path", {});
  };

  /** Does something with the creations and shows how they are now. */
  const change = async (work: () => Promise<unknown>) => {
    if (isBusy.current) return;
    isBusy.current = true;
    try {
      await work();
      await load();
    } catch (cause) {
      setError(
        cause instanceof StudioFull
          ? `Ya tenés ${MAX_CREATIONS} creaciones, que son las que entran. Borrá alguna para hacer otra.`
          : "No se pudo guardar en este dispositivo. Probá de nuevo."
      );
    } finally {
      isBusy.current = false;
    }
  };
  const create = (from?: { title: string; code: string }) => {
    playFeedback("tap");
    void change(async () => {
      const { id } = await studio.create(from);
      navigation.navigate("Creation", { id });
    });
  };

  const count = made?.creations.length ?? 0;
  return (
    <View style={styles.root}>
      <Starfield />
      <BackHeader title="Estudio" onBack={goBack}>
        {count > 0 ? <Text style={styles.count}>{count === 1 ? "1 creación" : `${count} creaciones`}</Text> : null}
      </BackHeader>
      <WritingScroll contentContainerStyle={styles.content}>
        <Text style={styles.note}>Ventanas hechas por vos, con pseudocódigo. Quedan guardadas en este dispositivo.</Text>
        <Pressable3D label="Crear" onPress={() => create()} disabled={!made} accessibilityHint="Abre un editor vacío" />
        {error ? (
          <Text role="alert" accessibilityLiveRegion="polite" style={styles.error}>
            {error}
          </Text>
        ) : null}
        {!made ? (
          error ? <Pressable3D label="Reintentar" variant="secondary" onPress={() => void load()} /> : <ActivityIndicator size="large" color={colors.accent} />
        ) : (
          <View style={styles.section}>
            <Text accessibilityRole="header" style={styles.sectionTitle}>
              Tus creaciones
            </Text>
            {count === 0 ? <Text style={styles.note}>Todavía no hiciste ninguna. Empezá de cero o abrí un ejemplo.</Text> : null}
            {made.creations.map((creation) => (
              <CreationCard
                key={creation.id}
                creation={creation}
                onOpen={() => {
                  playFeedback("tap");
                  navigation.navigate("Creation", { id: creation.id });
                }}
                onRename={(title) => void change(() => studio.change(creation.id, { title }))}
                onDuplicate={() => void change(() => studio.duplicate(creation.id))}
                onDelete={() => void change(() => studio.remove(creation.id))}
              />
            ))}
            {made.damaged > 0 ? (
              <Text style={styles.damaged}>
                {made.damaged === 1
                  ? "Hay 1 creación dañada que no se puede abrir. No se borró: quedó apartada en este dispositivo."
                  : `Hay ${made.damaged} creaciones dañadas que no se pueden abrir. No se borraron: quedaron apartadas en este dispositivo.`}
              </Text>
            ) : null}
          </View>
        )}
        <View style={styles.section}>
          <Text accessibilityRole="header" style={styles.sectionTitle}>
            Ejemplos
          </Text>
          <Text style={styles.note}>Se abre una copia tuya: cambiala sin miedo.</Text>
          <ExampleList onPick={create} />
        </View>
      </WritingScroll>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  count: { ...typography.caption, color: colors.textMuted },
  content: {
    width: "100%",
    maxWidth: 680,
    alignSelf: "center",
    padding: spacing.lg,
    paddingBottom: screenBottom,
    gap: spacing.lg
  },
  error: { ...typography.body, color: colors.danger },
  note: { ...typography.body, color: colors.textMuted },
  damaged: { ...typography.caption, color: colors.warning },
  section: { gap: spacing.sm },
  sectionTitle: { ...typography.subtitle, color: colors.text }
});
