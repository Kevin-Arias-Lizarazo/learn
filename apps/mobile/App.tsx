import React, { useCallback, useRef } from "react";
import { View } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import {
  NavigationContainer,
  DarkTheme,
  createNavigationContainerRef,
  getStateFromPath,
  type LinkingOptions
} from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import PathScreen from "./src/screens/PathScreen";
import { GalleryScreen } from "./src/screens/GalleryScreen";
import LessonScreen from "./src/screens/LessonScreen";
import DeveloperScreen from "./src/screens/DeveloperScreen";
import ProjectScreen from "./src/screens/ProjectScreen";
import ProjectsScreen from "./src/screens/ProjectsScreen";
import ReviewScreen from "./src/screens/ReviewScreen";
import StudioScreen from "./src/screens/StudioScreen";
import CreationScreen from "./src/screens/CreationScreen";
import CreationViewScreen from "./src/screens/CreationViewScreen";
import WelcomeScreen from "./src/screens/WelcomeScreen";
import ExamScreen from "./src/screens/ExamScreen";
import RoadmapScreen from "./src/screens/RoadmapScreen";
import { markUserGesture, useAudioRuntime } from "./src/audio/service";
import { wholePath } from "./src/logic/address";
import { ACTIVE_EXAM_KEY, parseActiveExam } from "./src/logic/exam";
import type { Address } from "./src/studio/desk";
import { colors } from "./src/theme";

export type RootStackParamList = {
  Welcome: undefined;
  Path: { stageId?: string; focusTopicId?: string } | undefined;
  Lesson: { lessonId: string };
  Review: undefined;
  Roadmap: undefined;
  Projects: undefined;
  Project: { projectId: string };
  Studio: undefined;
  /** `nueva` is one that is not kept yet, which can start from an example. */
  Creation: Address;
  /** Only what a creation opens. */
  CreationView: Address;
  Developer: undefined;
  /** Development only. */
  Gallery: { visual?: string } | undefined;
  Exam: { stageId: string; throughTopicId?: string; resume?: boolean; examId?: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const navigationRef = createNavigationContainerRef<RootStackParamList>();

/** Web paths for the learner flow; Exam is intentionally absent so it cannot be deep-linked. */
export const linking: LinkingOptions<RootStackParamList> = {
  prefixes: [],
  getStateFromPath: (path, options) => getStateFromPath(wholePath(path), options),
  config: {
    screens: {
      Welcome: "",
      Path: {
        path: "camino/:stageId?",
        parse: { stageId: String }
      },
      Lesson: {
        path: "leccion/:lessonId",
        parse: { lessonId: String }
      },
      Review: "repaso",
      Roadmap: "hoja-de-ruta",
      Projects: "proyectos",
      Project: {
        path: "proyecto/:projectId",
        parse: { projectId: String }
      },
      Studio: "estudio",
      Creation: { path: "estudio/:id", parse: { id: String } },
      CreationView: { path: "estudio/:id/ver", parse: { id: String } },
      Developer: "desarrollador",
      ...(__DEV__ ? { Gallery: "dibujos/:visual?" } : {})
    }
  }
};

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
  const bootChecked = useRef(false);

  // Reloading while an exam is open returns straight to the open question.
  const restoreOpenExam = useCallback(() => {
    if (bootChecked.current) return;
    bootChecked.current = true;
    AsyncStorage.getItem(ACTIVE_EXAM_KEY)
      .then((raw) => {
        const active = parseActiveExam(raw);
        if (active && navigationRef.isReady()) {
          navigationRef.navigate("Exam", {
            stageId: active.stageId,
            resume: true,
            examId: active.examId
          });
        }
      })
      .catch(() => {
        // Best-effort restore.
      });
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: colors.bg }}>
      <View style={{ flex: 1 }} onTouchStart={markUserGesture}>
        <NavigationContainer
          ref={navigationRef}
          theme={navigationTheme}
          linking={linking}
          onReady={restoreOpenExam}
        >
          <Stack.Navigator
            screenOptions={{
              headerStyle: { backgroundColor: colors.surface },
              headerTintColor: colors.text,
              headerTitleStyle: { color: colors.text }
            }}
          >
            <Stack.Screen
              name="Welcome"
              component={WelcomeScreen}
              options={{ title: "Inicio", headerShown: false }}
            />
            <Stack.Screen
              name="Path"
              component={PathScreen}
              options={{ title: "Camino", headerShown: false }}
            />
            <Stack.Screen
              name="Lesson"
              component={LessonScreen}
              options={{ title: "Lección", headerBackTitle: "Volver al camino" }}
            />
            {__DEV__ ? (
              <Stack.Screen name="Gallery" component={GalleryScreen} options={{ title: "Dibujos" }} />
            ) : null}
            <Stack.Screen
              name="Review"
              component={ReviewScreen}
              options={{ title: "Repaso", headerBackTitle: "Volver al camino" }}
            />
            <Stack.Screen
              name="Roadmap"
              component={RoadmapScreen}
              options={{ title: "Hoja de ruta", headerShown: false }}
            />
            <Stack.Screen
              name="Projects"
              component={ProjectsScreen}
              options={{ title: "Proyectos", headerShown: false }}
            />
            <Stack.Screen
              name="Project"
              component={ProjectScreen}
              options={{ title: "Proyecto", headerShown: false }}
            />
            <Stack.Screen name="Studio" component={StudioScreen} options={{ title: "Estudio", headerShown: false }} />
            <Stack.Screen name="Creation" component={CreationScreen} options={{ title: "Creación", headerShown: false }} />
            <Stack.Screen name="CreationView" component={CreationViewScreen} options={{ title: "Ver", headerShown: false }} />
            <Stack.Screen
              name="Developer"
              component={DeveloperScreen}
              options={{ title: "Desarrollador", headerShown: false }}
            />
            <Stack.Screen
              name="Exam"
              component={ExamScreen}
              options={{ title: "Examen", headerShown: false }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </View>
    </GestureHandlerRootView>
  );
}
