import { Redirect } from 'expo-router';

/**
 * Root Index Component (App Entry)
 * 
 * This file handles the initial navigation logic for the application.
 * It determines whether to direct the user to the Login screen or 
 * the main authenticated area of the app (tabs).
 */
export default function Index() {
  // Placeholder for authentication logic.
  // In a real application, you would check a persistent storage or 
  // global state (e.g., Context/Zustand/Redux) here.
  const isLoggedIn = false; 

  // If the user is not logged in, prevent direct access to the app 
  // and redirect them to the Login screen.
  if (!isLoggedIn) {
    return <Redirect href="/login" />;
  }

  // Ifauthenticated, navigate to the main tabs (index inside (tabs)).
  return <Redirect href="/(tabs)" />;
}
