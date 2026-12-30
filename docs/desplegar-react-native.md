# Desplegar una app React Native en Android

Recorrido real de un "Hola mundo" con Expo SDK 58 y Expo Go en el emulador `Pixel_8_Android_14` (Android 14). Los pasos 1 a 5 se probaron; lo que no, está indicado.

**Expo Go** es una app que ejecuta tu código sin compilar un APK, así que no hacen falta Gradle, NDK ni Java. A cambio, tu app corre dentro de Expo Go y necesita la PC encendida.

## 1. Encender el dispositivo

Android Studio > Device Manager > Play en `Pixel 8 Android 14`. Después, comprobar:

```bash
adb emu avd name                       # Pixel_8_Android_14
adb shell getprop sys.boot_completed   # 1
adb shell df -h /data                  # espacio libre
```

Expo Go pesa 214 MB. Con 344 MB libres la instalación falló; con 3,9 GB funcionó.

## 2. Crear el proyecto

```bash
npx create-expo-app@latest hola-mundo --template blank-typescript@sdk-58
cd hola-mundo
```

## 3. Escribir la pantalla

Reemplazar `App.tsx`:

```tsx
import React from 'react';
import { StatusBar, StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" />
      <Text style={styles.title}>Hola mundo</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
  },
  title: { fontSize: 36, fontWeight: '700', color: '#111111' },
});
```

Comprobar antes de desplegar:

```bash
npx tsc --noEmit
npx expo install --check
```

## 4. Desplegar

```bash
npx expo start --android --port 8090
```

El comando descarga e instala Expo Go, compila el código y abre la app. Terminó bien cuando aparece `Android Bundled ... index.ts`. La primera vez tardó unos 2 minutos.

Se usa 8090 porque 8081, el puerto por defecto, lo ocupa la app `learn`.

La primera vez, Expo Go muestra un menú encima de la app: cerrarlo con la **X**. "Atrás" no lo cerró.

## 5. Trabajar con la app

- **Cambios en vivo**: al guardar `App.tsx`, la pantalla se actualiza sola.
- **Volver a abrirla** si se reinició el dispositivo y Metro sigue corriendo:

```bash
adb reverse tcp:8090 tcp:8090
adb shell am start -a android.intent.action.VIEW -d "exp://127.0.0.1:8090" host.exp.exponent
```

- **Detener el servidor**: `Ctrl+C` en su terminal.
- **Quitar Expo Go**: `adb uninstall host.exp.exponent`.

## En un teléfono real (sin probar)

- **Por USB**: activar la depuración USB y usar el mismo comando del paso 4.
- **Por Wi-Fi**: instalar Expo Go, conectar el teléfono a la misma red, ejecutar `npx expo start` y escanear el código QR.

La versión de Expo Go tiene que ser compatible con SDK 58.

## Para tener un APK propio (sin probar)

Hace falta si la app debe funcionar sin la PC o usa módulos nativos que Expo Go no trae:

```bash
npx expo run:android --variant release
```

Requiere Java 17 ([cómo elegirlo](depurar-android.md#elegir-la-versión-de-java)) y descarga el NDK y otras piezas del SDK, que ocupan varios GB. Para publicarla hay que firmarla con una clave propia.

## Problemas que aparecieron

| Mensaje | Solución |
| --- | --- |
| `Requested internal only, but not enough space` | Liberar espacio o usar otro emulador |
| `device 'emulator-5554' not found` | El emulador se cerró; encenderlo y reabrir la app (paso 5) |
| La app se instaló en otro emulador | Dejar encendido solo uno y comprobarlo con `adb emu avd name` |

Ver también: [conectarse y depurar](depurar-android.md) y [el dispositivo en la barra lateral](dispositivo-barra-lateral.md).
