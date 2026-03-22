import { createContext, useContext, useState } from 'react';

const ThemeContext = createContext();

export const THEMES = {
  light: {
    bg: '#FAF6EE', card: '#FFFFFF', text: '#1A1208',
    textLight: '#6B4C35', gold: '#C9A84C', goldLight: '#E8C878',
    sunni: '#2D6A4F', sunniBg: '#D8F3DC',
    shia: '#9B1D20', shiaBg: '#FAD7D8',
    header: '#1A1208', tabBar: '#1A1208', border: '#E5E7EB',
  },
  dark: {
    bg: '#0D0A04', card: '#1E1810', text: '#F5EDD6',
    textLight: '#C9A884', gold: '#E8C878', goldLight: '#F5DFA0',
    sunni: '#52B788', sunniBg: '#1A3D28',
    shia: '#C1666B', shiaBg: '#3D1A1C',
    header: '#0D0A04', tabBar: '#0D0A04', border: '#2C2010',
  },
};

export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(false);
  const theme = isDark ? THEMES.dark : THEMES.light;
  const toggle = () => setIsDark(d => !d);
  return (
    <ThemeContext.Provider value={{ theme, isDark, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
