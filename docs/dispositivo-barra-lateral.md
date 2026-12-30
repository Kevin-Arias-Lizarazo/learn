# Levantar un dispositivo Android en la barra lateral

Muestra el emulador dentro de Gentle Shell, en vivo y táctil, sin una ventana aparte.

> **En esta PC, el panel todavía no logra encender el emulador** (emulador 34.2.13): se cierra al iniciar los gráficos. Por ahora, encenderlo desde Android Studio y después mostrarlo en el panel. Ver [Por qué falla](#por-qué-falla-el-encendido-desde-el-panel).

Los nombres de botones salen de los textos en español de la app instalada; no se recorrieron a mano.

## Lo que funciona hoy

1. Android Studio > Device Manager > Play en `Pixel 8 Android 14`. Tarda entre 1,5 y 2 minutos.
2. Mostrarlo en el panel: `gentle-device.cmd open "Pixel_8_Android_14"`.

## Desde la interfaz

1. Abrir la paleta de comandos con `Ctrl+K`, escribir **Dispositivos** y pulsar Enter. También sirve el botón con la ayuda "Dispositivos: simuladores y emuladores".
2. En el panel, pulsar **Abrir un simulador o emulador**.
3. Elegir `Pixel_8_Android_14`. Si dice que está apagado, pulsar **Iniciar**.
4. Esperar a que pase de **Arrancando** a **En ejecución**.

Si el panel pide activar algo: **Configuración → Dispositivos → Usar dispositivos**. Para que los agentes también lo manejen, activar **Los agentes pueden usar dispositivos**.

## Desde la terminal

```bash
gentle-device.cmd list                                       # dispositivos y su estado
gentle-device.cmd open "Pixel_8_Android_14"                  # encender y mostrar en el panel
gentle-device.cmd close "Pixel_8_Android_14"                 # cerrar solo la pestaña
gentle-device.cmd close "Pixel_8_Android_14" --shutdown      # apagarlo
```

En Git Bash hay que escribir `.cmd`. En PowerShell o CMD alcanza con `gentle-device`.

Para confirmar que arrancó, y que es el correcto:

```bash
adb shell getprop sys.boot_completed   # 1 = listo
adb emu avd name                       # nombre del emulador
```

## Qué hace cada control

| Control | Efecto |
| --- | --- |
| Anclar a la derecha | Lo fija como barra lateral |
| Flotar / Mantener flotando | Lo separa en un panel flotante |
| Ocultar | Esconde el panel; el dispositivo sigue encendido |
| Cerrar la pestaña | Quita la pestaña; el dispositivo sigue encendido |
| Apagar | Apaga el dispositivo |

## Problemas que aparecieron

| Síntoma | Causa y solución |
| --- | --- |
| `gentle-device: command not found` | En Git Bash, usar `gentle-device.cmd` |
| `didn't finish starting in time` | El emulador se cerró al arrancar. Ver la sección siguiente |
| La app aparece en otro emulador | Todos se llaman `emulator-5554` cuando están solos. Comprobar con `adb emu avd name` |
| `Can't find service: package` | Android todavía está arrancando. Esperar a que `sys.boot_completed` sea 1 |

## Por qué falla el encendido desde el panel

El panel enciende el emulador con `-no-window -gpu auto`; Android Studio, con `-qt-hide-window`. En el volcado del fallo figura:

```
Failed to make GLES 2.x context current.
Failed to initialize GL emulation.
```

El emulador se cierra en ese momento, pero el panel sigue esperando hasta agotar el tiempo. Por eso parece lento.

Posibles arreglos, sin probar:

- Actualizar Android Emulator en Android Studio > SDK Manager > SDK Tools. El panel recomienda la versión 36 o posterior.
- Definir la variable de entorno `EXPO_DEVICE_HUB_EMULATOR_EXTRA_ARGS=-gpu host` y reiniciar Gentle Shell.

Android Studio tampoco arranca rápido con este AVD, porque tiene activado el arranque en frío (`fastboot.forceColdBoot=yes`). Para acelerarlo: Device Manager > Edit > Advanced Settings > Boot option > Quick boot.

Siguiente paso: [desplegar una app en el dispositivo](desplegar-react-native.md).
