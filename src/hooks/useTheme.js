import { useCallback, useState } from 'react';

// The initial class is set by the inline script in index.html.
export function useTheme() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));

  const toggle = useCallback(() => {
    setDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle('dark', next);
      try {
        localStorage.setItem('theme', next ? 'dark' : 'light');
      } catch {
        /* private mode: ignore */
      }
      return next;
    });
  }, []);

  return { dark, toggle };
}
