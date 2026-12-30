# Conectarse a Android y depurar apps

Otras guías: [desplegar una app React Native](desplegar-react-native.md) y [el dispositivo en la barra lateral](dispositivo-barra-lateral.md).

Guía para Windows con Git Bash. Lo marcado con ✔ se probó en el emulador `Pixel_8_Android_14` (API 34, x86_64). Lo demás es el procedimiento estándar, sin probar en esta máquina.

## Lo mínimo

```bash
adb devices -l                                  # ✔ tiene que decir "device"
adb install -r app-debug.apk                    # instalar o actualizar
adb shell am start -n <paquete>/<Activity>      # abrir
adb logcat --pid=$(adb shell pidof -s <paquete>) # ver sus logs
```

## 1. Preparar la terminal

```bash
export ANDROID_HOME="$LOCALAPPDATA/Android/Sdk"
export PATH="$ANDROID_HOME/platform-tools:$ANDROID_HOME/emulator:$PATH"
export MSYS_NO_PATHCONV=1
```

`MSYS_NO_PATHCONV` evita que Git Bash convierta `/sdcard/...` en una ruta de Windows.

### Elegir la versión de Java

El `JAVA_HOME` del sistema apunta a Java 8 y las compilaciones de Android actuales necesitan 17. No hace falta cambiarlo: se le indica a Gradle cuál usar. Hay instalados `jdk-17` y `jdk-24` en `C:/Program Files/Java`.

| Alcance | Cómo |
| --- | --- |
| Todos los proyectos de esta PC (recomendado) | `org.gradle.java.home=C:/Program Files/Java/jdk-17` en `~/.gradle/gradle.properties` |
| Un proyecto | la misma línea en su `gradle.properties` ✔ |
| Un solo comando | `JAVA_HOME="/c/Program Files/Java/jdk-17" ./gradlew installDebug` ✔ |

- Probado con Gradle 8.6 y 9.5.1, con `JAVA_HOME` en Java 8.
- La ruta es propia de cada PC: en un proyecto compartido, conviene no subirla al repositorio.
- Si la línea está en los dos archivos, gana la de `~/.gradle`.
- Para comprobarlo: `./gradlew --version`.
- Android Studio lo elige aparte, en Settings > Build, Execution, Deployment > Build Tools > Gradle > Gradle JDK.

Esto define con qué Java corre Gradle. La versión para la que se compila el código va en `build.gradle.kts`:

```kotlin
kotlin { jvmToolchain(17) }
```

## 2. Conectar el dispositivo

### Emulador

```bash
emulator -list-avds                  # ✔
emulator -avd Pixel_8_Android_14     # o Android Studio > Device Manager > Play
adb wait-for-device
adb shell getprop sys.boot_completed # ✔ 1 = terminó de arrancar
```

### Teléfono por USB

1. Ajustes > Acerca del teléfono > tocar 7 veces "Número de compilación".
2. Opciones para desarrolladores > activar "Depuración por USB".
3. Conectar un cable de datos y aceptar la huella RSA en la pantalla.
4. `adb devices` tiene que mostrar `device`.

En Xiaomi/MIUI hay que activar además "Instalar vía USB".

### Teléfono por Wi-Fi (Android 11 o superior)

Con la PC y el teléfono en la misma red, abrir Opciones para desarrolladores > Depuración inalámbrica > Vincular con código.

```bash
adb pair <ip>:<puerto-de-vinculación>    # pide el código de 6 dígitos
adb connect <ip>:<puerto-de-conexión>    # es OTRO puerto, el de la pantalla principal
```

### Varios dispositivos a la vez

Elegir uno con `-s`: `adb -s emulator-5554 shell ...` ✔

## 3. Instalar y abrir

```bash
./gradlew installDebug                                     # proyecto Android nativo
adb shell pm list packages -3                              # ✔ apps instaladas
adb shell cmd package resolve-activity --brief <paquete>   # ✔ muestra su Activity
adb shell am force-stop <paquete>                          # cerrarla
```

Estos dos **borran los datos de la app**: `adb shell pm clear <paquete>` y `adb uninstall <paquete>`.

## 4. Depurar

### Con breakpoints, en Android Studio

- **Desde el inicio**: abrir el proyecto, marcar el breakpoint y pulsar Debug (Shift+F9).
- **App ya abierta**: Run > Attach Debugger to Android Process.
- **Si falla al arrancar**: `adb shell am start -D -n <paquete>/<Activity>`. La app espera hasta que se conecte el depurador.

Solo funciona con apps depurables. Para comprobarlo:

```bash
adb shell dumpsys package <paquete> | grep DEBUGGABLE   # ✔
```

### Logs y cierres inesperados

```bash
adb logcat -b crash -d          # ✔ últimos cierres, con su traza
adb logcat '*:E'                # ✔ solo errores
adb logcat -s MiTag             # un solo tag
adb logcat -c                   # vaciar antes de reproducir el fallo
```

En la traza, buscar `FATAL EXCEPTION`, confirmar que `Process:` sea la app propia y leer el último `Caused by:`.

### Pantalla y datos

```bash
adb exec-out screencap -p > pantalla.png                # ✔
adb shell uiautomator dump /sdcard/ui.xml               # ✔ árbol de la interfaz
adb pull /sdcard/ui.xml                                 # ✔
adb shell dumpsys activity activities | grep Resumed    # ✔ pantalla actual
adb shell run-as <paquete> ls databases                 # ✔ archivos privados (app depurable)
```

En Android Studio: Layout Inspector, App Inspection (bases de datos y red) y Profiler.

## 5. Llegar a un servidor de la PC

Dentro de Android, `localhost` es el propio dispositivo, no la PC.

| Caso | Solución |
| --- | --- |
| Emulador o USB | `adb reverse tcp:3000 tcp:3000` ✔ y usar `localhost:3000` |
| Solo emulador | usar `10.0.2.2:3000` ✔ (responde al ping) |
| Wi-Fi sin adb | usar la IP de la PC y permitir el puerto en el firewall |

`adb reverse` se pierde al reiniciar el dispositivo. Para ver los activos: `adb reverse --list`.

## 6. Este proyecto (learn)

No tiene carpeta `android/`: se abre con Expo, no con Android Studio. Probado en el emulador con Expo Go: intro, camino, menú, secciones, hoja de ruta, examen y un nivel completo.

```bash
pnpm --filter @learn/api dev         # terminal 1: API en el puerto 3000
adb reverse tcp:3000 tcp:3000        # la app busca localhost:3000
pnpm --filter @learn/mobile android  # terminal 2: abre la app en Expo Go
```

Ese recorrido usa el progreso real. Para probar sin tocarlo, con otra API y otro puerto de Metro (Git Bash) ✔:

```bash
(cd apps/api && DB_PATH="$(mktemp -d)/prueba.db" PORT=3001 npx tsx src/server.ts)     # terminal 1
adb reverse tcp:3001 tcp:3001
(cd apps/mobile && EXPO_PUBLIC_API_URL=http://localhost:3001 npx expo start --android --port 8082)  # terminal 2
```

La primera compilación tardó 36 segundos.

- Si Metro ya está corriendo en 8081, pulsar `a` en esa terminal en lugar de abrir otro.
- En la terminal de Expo: `r` recarga, `j` abre las DevTools (breakpoints de JavaScript) y `m` abre el menú en el dispositivo.
- Los `console.log` salen en la terminal de Expo y en `adb logcat -s ReactNativeJS`.
- La API usa el progreso real de `apps/api/data.db`. Para pruebas, definir `DB_PATH` con otro archivo.

## 7. Problemas comunes

| Síntoma | Qué hacer |
| --- | --- |
| La lista sale vacía | Probar otro cable o puerto, revisar el driver USB, `adb kill-server && adb start-server` |
| `unauthorized` | Aceptar la huella; si no aparece, revocar las autorizaciones USB y reconectar |
| `offline` | `adb reconnect` o reiniciar el dispositivo |
| `more than one device` | Agregar `-s <serial>` |
| `INSTALL_FAILED_UPDATE_INCOMPATIBLE` | La firma es distinta: hay que desinstalar, y eso borra los datos |
| `INSTALL_FAILED_NO_MATCHING_ABIS` | El APK no incluye `x86_64`, la arquitectura del emulador |
| `Network request failed` | Revisar `adb reverse`; si usa `http://` en una app release, Android lo bloquea por defecto |
| `run-as: package not debuggable` | Instalar la versión debug |
