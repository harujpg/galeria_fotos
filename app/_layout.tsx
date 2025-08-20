import { Stack } from "expo-router";
import { useFonts, SpaceMono_400Regular } from "@expo-google-fonts/space-mono";
import { ThemeProvider, DarkTheme } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import { colors } from "@/styles/colors";

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    SpaceMono_400Regular,
  });

  if (!fontsLoaded) {
    return null;
  }

  const theme = {
    ...DarkTheme,
    colors: {
      ...DarkTheme.colors,
      background: colors.background,
      primary: colors.primary,
      text: colors.text,
    },
  };

  return (
    <ThemeProvider value={theme}>
      <StatusBar style="light" />
      <Stack screenOptions={{ headerShown: false }} />
    </ThemeProvider>
  );
}