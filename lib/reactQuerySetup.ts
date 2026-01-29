import { AppState, AppStateStatus, Platform } from "react-native";
import { focusManager, onlineManager } from "@tanstack/react-query";
import NetInfo from "@react-native-community/netinfo";

export function setupReactQuery() {
  // Online status management
  onlineManager.setEventListener((setOnline) => {
    return NetInfo.addEventListener((state) => {
      setOnline(!!state.isConnected);
    });
  });

  // App focus refetching
  function onAppStateChange(status: AppStateStatus) {
    if (Platform.OS !== "web") {
      focusManager.setFocused(status === "active");
    }
  }

  const subscription = AppState.addEventListener("change", onAppStateChange);

  return () => {
    subscription.remove();
  };
}
