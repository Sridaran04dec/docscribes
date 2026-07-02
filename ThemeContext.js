import React from 'react';

export const ThemeContext = React.createContext({
  mode: 'light',
  toggleTheme: () => {},
});
