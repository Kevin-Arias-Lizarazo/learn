import React from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { NavigationContainer, DarkTheme } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import PathScreen from "./src/screens/PathScreen";
import LessonScreen from "./src/screens/LessonScreen";
import ReviewScreen from "./src/screens/ReviewScreen";
import WelcomeScreen from "./src/screens/WelcomeScreen";

export type RootStackParamList = {
  Welcome: undefined;
  Path: undefined;
  Lesson: { lessonId: string };
  Review: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const theme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    primary: "#7c5cff",
    background: "#0e0e14",
    card: "#181822"
  }
};

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer theme={theme}>
        <Stack.Navigator
          screenOptions={{ headerStyle: { backgroundColor: "#181822" }, headerTintColor: "#fff" }}
        >
          <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Path" component={PathScreen} options={{ title: "Camino" }} />
          <Stack.Screen name="Lesson" component={LessonScreen} options={{ title: "Lección" }} />
          <Stack.Screen name="Review" component={ReviewScreen} options={{ title: "Repaso" }} />
        </Stack.Navigator>
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}
