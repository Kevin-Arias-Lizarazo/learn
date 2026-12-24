import React from "react";
import { View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { NavigationContainer, DarkTheme } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import PathScreen from "./src/screens/PathScreen";
import LessonScreen from "./src/screens/LessonScreen";
import ReviewScreen from "./src/screens/ReviewScreen";
import WelcomeScreen from "./src/screens/WelcomeScreen";
import { markUserGesture, useAudioRuntime } from "./src/audio/service";
import { colors } from "./src/theme";

export type RootStackParamList = {
  Welcome: undefined;
  Path: undefined;
  Lesson: { lessonId: string };
  Review: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const navigationTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    primary: colors.primary,
    background: colors.bg,
    card: colors.surface,
    text: colors.text,
    border: colors.border,
    notification: colors.accent
  }
};

export default function App() {
  useAudioRuntime();
  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: colors.bg }}>
      <View style={{ flex: 1 }} onTouchStart={markUserGesture}>
      <NavigationContainer theme={navigationTheme}>
        <Stack.Navigator
          screenOptions={{
            headerStyle: { backgroundColor: colors.surface },
            headerTintColor: colors.text,
            headerTitleStyle: { color: colors.text }
          }}
        >
          <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Path" component={PathScreen} options={{ title: "Camino" }} />
          <Stack.Screen name="Lesson" component={LessonScreen} options={{ title: "Lección" }} />
          <Stack.Screen name="Review" component={ReviewScreen} options={{ title: "Repaso" }} />
        </Stack.Navigator>
      </NavigationContainer>
      </View>
    </GestureHandlerRootView>
  );
}
