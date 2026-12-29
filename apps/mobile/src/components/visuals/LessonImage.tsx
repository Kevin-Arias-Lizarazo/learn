import React, { useState } from "react";
import { Image, StyleSheet, Text } from "react-native";
import type { ClientLessonCard } from "@learn/shared";
import { API_BASE_URL } from "../../api";
import { colors, radii, typography } from "../../theme";

/** Picture of a card; its description takes its place when it cannot be shown. */
export function LessonImage({ image }: { image: NonNullable<ClientLessonCard["image"]> }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <Text style={styles.alt}>{image.alt}</Text>;
  return (
    <Image
      source={{ uri: `${API_BASE_URL}/material/images/${image.name}` }}
      accessibilityLabel={image.alt}
      resizeMode="contain"
      onError={() => setFailed(true)}
      style={styles.image}
    />
  );
}

const styles = StyleSheet.create({
  image: { width: "100%", height: 220, borderRadius: radii.lg },
  alt: { ...typography.caption, color: colors.textMuted }
});
