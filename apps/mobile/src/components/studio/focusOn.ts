import { AccessibilityInfo, Platform, type HostInstance } from "react-native";

/** Takes the keyboard, or the screen reader of a phone, to something that is seen. */
export function focusOn(node: HostInstance | null | undefined): void {
  if (!node) return;
  if (Platform.OS === "web") node.focus();
  else AccessibilityInfo.sendAccessibilityEvent(node, "focus");
}
