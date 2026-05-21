import { SafeAreaProvider } from 'react-native-safe-area-context';
import { enableScreens } from 'react-native-screens';
// enableScreens() activates native Android Fragment-based screen management.
// Must be called BEFORE NavigationContainer is rendered.
// Call it outside the component so it runs exactly once when the JS bundle loads.
enableScreens();
// SafeAreaProvider measures the device's safe zones (notch, gesture bar, etc.)
// and makes that data available via React Context to all child components.
// Must wrap NavigationContainer.

import { NavigationContainer } from '@react-navigation/native';
// NavigationContainer is the single source of truth for navigation state.
// It's equivalent to <BrowserRouter> in react-router.
// Every navigator (Stack, BottomTab) must be a descendant of this.

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
// Same as your web app. Creates the cache and provides it to the whole tree.

import AppNavigator from './src/navigation/AppNavigator';

import { LocationProvider } from './src/context/LocationContext.js';
import { TemperatureUnitProvider } from './src/context/TemperatureUnitContext';

// Create a single QueryClient instance outside the component.
// This is the in-memory cache for all your API calls.
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2, // retry failed requests twice before showing error
      staleTime: 1000 * 60 * 5, // data is "fresh" for 5 minutes (no refetch)
    },
  },
});

const App = () => {
  return (
    /*// Order matters: SafeAreaProvider → NavigationContainer →  QueryClientProvider*/
    <SafeAreaProvider>
      <TemperatureUnitProvider>
        <LocationProvider>
          <NavigationContainer>
            <QueryClientProvider client={queryClient}>
              <AppNavigator />
            </QueryClientProvider>
          </NavigationContainer>
        </LocationProvider>
      </TemperatureUnitProvider>
    </SafeAreaProvider>
  );
};

export default App;
