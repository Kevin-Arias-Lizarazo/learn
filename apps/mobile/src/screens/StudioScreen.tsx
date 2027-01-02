import React, { useCallback, useEffect, useRef, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../../App";
import { BackHeader } from "../components/BackHeader";
import { Pressable3D, Starfield } from "../components/kit";
import { CreationCard } from "../components/studio/CreationCard";
import { ExampleList } from "../components/studio/ExampleList";
import { focusOn } from "../components/studio/focusOn";
import { WritingScroll } from "../components/WritingScroll";
import { playFeedback } from "../feedback";
import { afterRemoving, MAX_CREATIONS, StudioFull } from "../studio/creations";
import { NEW_ID, type Listed } from "../studio/desk";
import { desk, watchStudio } from "../studio/studio";
import { colors, screenBottom, spacing, typography } from "../theme";

type Props = NativeStackScreenProps<RootStackParamList, "Studio">;

const FULL = `Ya tenés ${MAX_CREATIONS} creaciones, que son las que entran. Borrá alguna para hacer otra.`;
/** Where the button that starts an empty one says its messages. */
const CREATE = "crear";

/** What the learner made, and where to start something new. */
export default function StudioScreen({ navigation }: Props) {
  const [made, setMade] = useState<{ creations: Listed[]; damaged: number } | null>(null);
  const [error, setError] = useState<string | null>(null);
  /** What is said where it was touched: under a creation, an example or the button that starts one. */
  const [news, setNews] = useState<{ at: string; text: string; isProblem: boolean } | null>(null);
  const isBusy = useRef(false);
  const cards = useRef(new Map<string, React.ComponentRef<typeof View>>()).current;
  const start = useRef<React.ComponentRef<typeof View>>(null);
  /** Who takes the focus of one that was deleted; null when it is nobody's turn. */
  const heir = useRef<{ id?: string } | null>(null);

  const load = useCallback(async () => {
    try {
      await desk.flush();
      setMade(await desk.list());
      setError(null);
    } catch {
      setError("No se pudieron leer tus creaciones.");
    }
  }, []);
  // Also when coming back from one of them, or when another tab changes them.
  useFocusEffect(
    useCallback(() => {
      setNews(null);
      void load();
      return watchStudio(() => void load());
    }, [load])
  );
  useEffect(() => {
    if (!heir.current) return;
    const { id } = heir.current;
    heir.current = null;
    focusOn(id === undefined ? start.current : cards.get(id));
  }, [made, cards]);

  const goBack = () => {
    if (navigation.canGoBack()) navigation.goBack();
    else navigation.replace("Path", {});
  };

  /** Does something with a creation, shows how all of them are now and says under it how it went. */
  const change = async (id: string, work: () => Promise<string | undefined>, problem: string) => {
    if (isBusy.current) return;
    isBusy.current = true;
    setNews(null);
    try {
      const text = await work();
      await load();
      if (text) setNews({ at: id, text, isProblem: false });
    } catch (cause) {
      setNews({ at: id, text: cause instanceof StudioFull ? FULL : problem, isProblem: true });
    } finally {
      isBusy.current = false;
    }
  };
  const rename = async (id: string, title: string) => {
    setNews(null);
    try {
      await desk.rename(id, title);
    } finally {
      await load();
    }
  };
  const duplicate = (id: string) =>
    change(
      id,
      async () => {
        const copy = await desk.duplicate(id);
        return copy && `Listo: «${copy.title}» quedó primera en la lista.`;
      },
      "No se pudo duplicar: no hay lugar en este dispositivo."
    );
  const remove = (id: string) =>
    change(
      id,
      async () => {
        await desk.remove(id);
        heir.current = { id: afterRemoving(made!.creations.map((one) => one.id), id) };
        return undefined;
      },
      "No se pudo borrar. Probá de nuevo."
    );

  const count = made?.creations.length ?? 0;
  /** It is kept from its first change, so looking leaves nothing behind. */
  const create = (example?: string) => {
    playFeedback("tap");
    if (count >= MAX_CREATIONS) setNews({ at: example ?? CREATE, text: FULL, isProblem: true });
    else navigation.navigate("Creation", { id: NEW_ID, example });
  };

  return (
    <View style={styles.root}>
      <Starfield />
      <BackHeader title="Estudio" onBack={goBack}>
        {count > 0 ? <Text style={styles.count}>{count === 1 ? "1 creación" : `${count} creaciones`}</Text> : null}
      </BackHeader>
      <WritingScroll contentContainerStyle={styles.content}>
        <Text style={styles.note}>Ventanas hechas por vos, con pseudocódigo. Quedan guardadas en este dispositivo.</Text>
        <Pressable3D ref={start} label="Crear" onPress={() => create()} disabled={!made} accessibilityHint="Abre un editor vacío" />
        {news?.at === CREATE ? (
          <Text role="alert" accessibilityLiveRegion="polite" style={styles.error}>
            {news.text}
          </Text>
        ) : null}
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
                news={news?.at === creation.id ? news : undefined}
                openRef={(node) => {
                  if (node) cards.set(creation.id, node);
                  else cards.delete(creation.id);
                }}
                onOpen={() => {
                  playFeedback("tap");
                  navigation.navigate("Creation", { id: creation.id });
                }}
                onRename={(title) => rename(creation.id, title)}
                onDuplicate={() => void duplicate(creation.id)}
                onDelete={() => void remove(creation.id)}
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
          <ExampleList onPick={({ id }) => create(id)} problem={news ? { id: news.at, text: news.text } : undefined} />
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
