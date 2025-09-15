'use client';

import * as React from 'react';
import { ThemeProvider as NextThemesProvider, useTheme as useNextTheme } from 'next-themes';
import type { ThemeProviderProps } from 'next-themes/dist/types';

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}

// Custom hook to handle the "e-ink" theme properly
export function useTheme() {
    const { theme, setTheme, ...rest } = useNextTheme();

    const customSetTheme = (newTheme: string) => {
        const html = document.documentElement;
        if (newTheme === 'e-ink') {
            html.classList.add('e-ink');
            html.classList.remove('dark');
        } else if (newTheme === 'dark') {
            html.classList.add('dark');
            html.classList.remove('e-ink');
        } else {
            html.classList.remove('dark');
            html.classList.remove('e-ink');
        }
        setTheme(newTheme);
    };
    
    React.useEffect(() => {
      const html = document.documentElement;
      if (theme === 'e-ink') {
        html.classList.add('e-ink');
        html.classList.remove('dark');
      } else if(theme === 'dark') {
        html.classList.add('dark');
        html.classList.remove('e-ink');
      } else {
        html.classList.remove('dark');
        html.classList.remove('e-ink');
      }
    }, [theme]);


    return { theme, setTheme: customSetTheme, ...rest };
}
