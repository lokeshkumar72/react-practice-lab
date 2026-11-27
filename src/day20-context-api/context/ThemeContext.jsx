import { createContext, useState } from "react";

// 1. Create Theme Context
export const ThemeContext = createContext();

// 2. Create Theme Provider
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  // 3. Toggle between light and dark themes
  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
