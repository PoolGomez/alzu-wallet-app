// context/ThemeContext.tsx
import React, { createContext, useContext } from "react";
import { useUserTheme } from "../hooks/useUserTheme";

type ThemeProviderProps = {
  children: React.ReactNode;
  userId: string | null;
};

const ThemeContext = createContext<any>(null);

export const ThemeProvider = ({ children, userId }: ThemeProviderProps) => {
  const theme = useUserTheme(userId);

  return (
    <ThemeContext.Provider value={theme}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
