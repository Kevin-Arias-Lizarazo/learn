import { TurboModuleRegistry, type TurboModule } from "react-native";

interface NativeClipboard extends TurboModule {
  setString: (text: string) => void;
}

/** False when the device did not let it. */
export async function copyText(text: string): Promise<boolean> {
  try {
    const clipboard = TurboModuleRegistry.get<NativeClipboard>("Clipboard");
    clipboard?.setString(text);
    return Boolean(clipboard);
  } catch {
    return false;
  }
}
