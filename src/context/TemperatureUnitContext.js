// src/context/TemperatureUnitContext.js
// This file is 100% identical to your web version.
// React Context works the same way in React Native.
// No imports change. No logic changes. Nothing.

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';
// All of these are from 'react' — same package, same API, same behavior.
// React Native uses React just like the web does.

const TemperatureUnitContext = createContext(null);
// createContext(null) creates a Context object.
// null is the default value if a component uses this context
// without being wrapped in the Provider. We'll always have the Provider
// so null is just a safety default.

export const TemperatureUnitProvider = ({ children }) => {
  const [isCelsius, setIsCelsius] = useState(true);

  const toggleUnit = useCallback(() => {
    setIsCelsius(prev => !prev);
  }, []);
  // useCallback memoizes the function so it doesn't get recreated
  // on every render. The [] means it's created once and reused.
  // This prevents unnecessary re-renders in child components that
  // receive this function as a prop.

  const value = useMemo(
    () => ({ isCelsius, toggleUnit }),
    [isCelsius, toggleUnit],
  );
  // useMemo memoizes the context value object itself.
  // Without this, a new object {} is created every render,
  // which would cause ALL context consumers to re-render even
  // if isCelsius didn't actually change.

  return (
    <TemperatureUnitContext.Provider value={value}>
      {children}
      {/* children is whatever is wrapped inside <TemperatureUnitProvider>.
          In React Native this works exactly like on web. */}
    </TemperatureUnitContext.Provider>
  );
};

export const useTemperatureUnit = () => {
  const context = useContext(TemperatureUnitContext);
  if (!context) {
    throw new Error(
      'useTemperatureUnit must be used within TemperatureUnitProvider',
    );
    // This error guard is helpful during development.
    // If you forget to wrap a screen in the provider,
    // you get a clear error message instead of a cryptic crash.
  }
  return context;
};
