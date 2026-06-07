import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface ThemeState {
  isDarkMode: boolean;
  toggleTheme: () => void;
  setTheme: (isDark: boolean) => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      isDarkMode: true,
      toggleTheme: () => set((state) => {
        const newTheme = !state.isDarkMode;
        document.documentElement.classList.toggle('dark', newTheme);
        return { isDarkMode: newTheme };
      }),
      setTheme: (isDark) => {
        document.documentElement.classList.toggle('dark', isDark);
        set({ isDarkMode: isDark });
      },
    }),
    {
      name: 'theme-storage',
    }
  )
);
