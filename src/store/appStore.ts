import { create } from 'zustand';
import { ColorSchemeName } from 'react-native';

interface AppState {
  theme: ColorSchemeName;
  isOnboarded: boolean;
}

interface AppActions {
  setTheme: (theme: ColorSchemeName) => void;
  setOnboarded: () => void;
}

export const useAppStore = create<AppState & AppActions>(set => ({
  theme: 'light',
  isOnboarded: false,
  setTheme: theme => set({ theme }),
  setOnboarded: () => set({ isOnboarded: true }),
}));
