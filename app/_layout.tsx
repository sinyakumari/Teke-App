import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';

// The root layout defines the navigation structure of the entire app.
export default function RootLayout() {
  const colorScheme = useColorScheme();

  // AUTHENTICATION GATE (Mock)
  // To show the Login screen, keep this as false.
  // To see the tabs, set this to true.
  const isLoggedIn = false;

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack 
        // Force the app to show the correct flow based on login state
        initialRouteName={isLoggedIn ? "(tabs)" : "login"}
        screenOptions={{ headerShown: false }}
      >
        {/* Auth Flow */}
        <Stack.Screen name="login" />
        <Stack.Screen name="register" />
        
        {/* Main App Flow */}
        <Stack.Screen name="(tabs)" />
        
        {/* Other screens */}
        <Stack.Screen name="modal" options={{ presentation: 'modal' }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
