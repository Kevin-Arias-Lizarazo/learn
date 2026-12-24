import React from "react";
import { ScrollView, View, Text, StyleSheet } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../../App";
import { Pressable3D, Starfield } from "../components/kit";
import { colors, spacing, typography } from "../theme";

type Props = NativeStackScreenProps<RootStackParamList, "Welcome">;

/** First-run welcome: what the app is and how it teaches, before the path. */
export default function WelcomeScreen({ navigation }: Props) {
  return (
    <View style={styles.root}>
      <Starfield />
      <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.logo}>learn</Text>
        <Text style={styles.tagline}>
          Algoritmia y desarrollo de software, paso a paso
        </Text>
      </View>

      <Text style={styles.body}>
        Empezás por qué es un sistema y las bases de pseudocódigo. Después el
        camino se abre en ramas y avanzás a tu ritmo.
      </Text>

      <View style={styles.features}>
        <View style={styles.featureRow}>
          <Text style={styles.featureIcon}>📖</Text>
          <View style={styles.featureTextWrap}>
            <Text style={styles.featureTitle}>Teoría corta, práctica al toque</Text>
            <Text style={styles.featureText}>
              Cada lección arranca con el concepto y lo ejercitás con preguntas,
              pseudocódigo y desafíos de predicción.
            </Text>
          </View>
        </View>
        <View style={styles.featureRow}>
          <Text style={styles.featureIcon}>⭐</Text>
          <View style={styles.featureTextWrap}>
            <Text style={styles.featureTitle}>XP y racha diaria</Text>
            <Text style={styles.featureText}>
              Ganás XP por cada acierto (más al primer intento) y la racha
              celebra los días que practicaste.
            </Text>
          </View>
        </View>
        <View style={styles.featureRow}>
          <Text style={styles.featureIcon}>🔁</Text>
          <View style={styles.featureTextWrap}>
            <Text style={styles.featureTitle}>Repaso inteligente</Text>
            <Text style={styles.featureText}>
              Lo que fallás vuelve en el momento justo: la cola de repaso agenda
              cada concepto hasta que lo dominás.
            </Text>
          </View>
        </View>
      </View>

      <Pressable3D
        label="Empezar el camino"
        size="lg"
        onPress={() => navigation.replace("Path")}
        style={styles.startButton}
      />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  container: {
    // Fill tall screens, scroll on short ones instead of overlapping.
    flexGrow: 1,
    padding: spacing.xxl,
    paddingTop: 72,
    paddingBottom: spacing.xxxl
  },
  hero: { alignItems: "center", marginBottom: spacing.xxl },
  logo: {
    color: colors.primaryBright,
    ...typography.display,
    fontSize: 44,
    lineHeight: 52,
    letterSpacing: -1,
    marginBottom: spacing.sm
  },
  tagline: {
    ...typography.body,
    color: colors.textSoft,
    textAlign: "center"
  },
  body: {
    ...typography.caption,
    fontSize: 14,
    lineHeight: 21,
    color: colors.textMuted,
    textAlign: "center",
    marginBottom: spacing.xxl
  },
  features: { flexGrow: 1, justifyContent: "center", gap: spacing.xl },
  featureRow: { flexDirection: "row", gap: spacing.md, alignItems: "flex-start" },
  featureIcon: { fontSize: 24, marginTop: 2 },
  featureTextWrap: { flex: 1 },
  featureTitle: {
    ...typography.bodyStrong,
    fontSize: 15,
    color: colors.text,
    marginBottom: spacing.xxs
  },
  featureText: { ...typography.caption, color: colors.textMuted },
  startButton: { marginTop: spacing.lg }
});
