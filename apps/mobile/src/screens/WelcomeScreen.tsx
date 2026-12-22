import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../../App";

type Props = NativeStackScreenProps<RootStackParamList, "Welcome">;

/** First-run welcome: what the app is and how it teaches, before the path. */
export default function WelcomeScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.logo}>learn</Text>
        <Text style={styles.tagline}>
          Algoritmia y desarrollo de software, paso a paso
        </Text>
      </View>

      <Text style={styles.body}>
        Un camino único por etapas, de lógica y pseudocódigo hasta arquitectura.
        Cada etapa se desbloquea al completar la anterior: la dificultad crece
        con vos, no delante de vos.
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

      <Pressable style={styles.startButton} onPress={() => navigation.replace("Path")}>
        <Text style={styles.startButtonText}>Empezar el camino</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0e0e14",
    padding: 24,
    paddingTop: 72,
    paddingBottom: 40
  },
  hero: { alignItems: "center", marginBottom: 28 },
  logo: {
    color: "#7c5cff",
    fontSize: 44,
    fontWeight: "800",
    letterSpacing: -1,
    marginBottom: 8
  },
  tagline: {
    color: "#c9c9d6",
    fontSize: 16,
    textAlign: "center",
    lineHeight: 22
  },
  body: {
    color: "#9a9aad",
    fontSize: 14,
    lineHeight: 21,
    textAlign: "center",
    marginBottom: 24
  },
  features: { flex: 1, justifyContent: "center", gap: 18 },
  featureRow: { flexDirection: "row", gap: 12, alignItems: "flex-start" },
  featureIcon: { fontSize: 24, marginTop: 2 },
  featureTextWrap: { flex: 1 },
  featureTitle: { color: "#fff", fontSize: 15, fontWeight: "700", marginBottom: 2 },
  featureText: { color: "#9a9aad", fontSize: 13, lineHeight: 18 },
  startButton: {
    backgroundColor: "#7c5cff",
    borderRadius: 12,
    padding: 16,
    alignItems: "center"
  },
  startButtonText: { color: "#fff", fontWeight: "800", fontSize: 16 }
});
