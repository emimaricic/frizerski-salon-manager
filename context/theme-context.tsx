import { cn } from "@/lib/cn";
import React, { createContext, useContext, useEffect, useState } from "react";
import { Appearance, View } from "react-native";

type Theme = "light" | "dark";

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  isDarkMode: boolean;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    // Initialize from system preference
    const systemTheme = Appearance.getColorScheme();
    return systemTheme === "dark" ? "dark" : "light";
  });

  const isDarkMode = theme === "dark";

  // Listen to system theme changes
  useEffect(() => {
    const subscription = Appearance.addChangeListener(({ colorScheme }) => {
      // Only update if you want to follow system changes
      // For now, we'll keep manual control, so comment this out
      // setTheme(colorScheme === "dark" ? "dark" : "light");
    });

    return () => subscription.remove();
  }, []);

  // Update Appearance when theme changes (for NativeWind compatibility)
  useEffect(() => {
    if (Appearance.setColorScheme) {
      Appearance.setColorScheme(theme);
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        isDarkMode,
        toggleTheme,
      }}
    >
      <View className={cn("flex-1", isDarkMode && "dark")}>{children}</View>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
