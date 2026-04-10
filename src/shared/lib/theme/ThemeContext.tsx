import { createContext } from 'react';

export const Theme = {
  Light: 'light',
  Dark: 'dark',
};

export type ThemeType = (typeof Theme)[keyof typeof Theme];

export const ThemeContext = createContext<ThemeType>(Theme.Light);
