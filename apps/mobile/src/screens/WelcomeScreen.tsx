import React from "react";
import { ScrollView, View, Text, StyleSheet } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../../App";
import { Pressable3D, Reveal, Starfield } from "../components/kit";
import { colors, motion, spacing, typography } from "../theme";

type Props = NativeStackScreenProps<RootStackParamList, "Welcome">;

const FEATURES = [
  {
    icon: "📖",
    title: "Teoría corta, práctica al toque",
    text: "Cada lección arranca con el concepto y lo ejercitás con preguntas, pseudocódigo y desafíos de predicción."
  },
  {
    icon: "⭐",
    title: "XP y racha diaria",
    text: "Ganás XP por cada acierto (más al primer intento) y la racha celebra los días que practicaste."
  },
  {
    icon: "🔁",
    title: "Repaso inteligente",
    text: "Lo que fallás vuelve en el momento justo: la cola de repaso agenda cada concepto hasta que lo dominás."
  }
] as const;

/** First-run welcome: what the app is and how it teaches, before the path. */
export default function WelcomeScreen({ navigation }: Props) {
  return (
    <View style={styles.root}>
      <Starfield drift />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.hero}>
          <Reveal delay={0} slide={20} scale={0.94}>
            <Text style={styles.logo}>learn</Text>
          </Reveal>
          <Reveal delay={motion.stagger.normal} slide={12}>
            <Text style={styles.tagline}>
              Algoritmia y desarrollo de software, paso a paso
            </Text>
          </Reveal>
        </View>

        <Reveal delay={motion.stagger.slow} slide={12}>
          <Text style={styles.body}>
            Empezás por qué es un sistema y las bases de pseudocódigo. Después el
            camino se abre en ramas y avanzás a tu ritmo.
          </Text>
        </Reveal>

        <View style={styles.features}>
          {FEATURES.map((feature, index) => (
            <Reveal
              key={feature.title}
              delay={motion.stagger.slow + motion.stagger.normal + index * motion.stagger.slow}
              slide={16}
            >
              <View style={styles.featureRow}>
                <Text style={styles.featureIcon}>{feature.icon}</Text>
                <View style={styles.featureTextWrap}>
                  <Text style={styles.featureTitle}>{feature.title}</Text>
                  <Text style={styles.featureText}>{feature.text}</Text>
                </View>
              </View>
            </Reveal>
          ))}
        </View>

        <Reveal delay={motion.stagger.slow * 4} slide={14} scale={0.96}>
          <Pressable3D
            label="Empezar el camino"
            size="lg"
            onPress={() => navigation.replace("Path")}
            style={styles.startButton}
          />
        </Reveal>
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
