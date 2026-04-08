import { useColorScheme } from 'nativewind';
import { LightTheme, DarkTheme } from '@/theme/colors';

export const useTheme = () => {
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === 'dark';
  const theme = isDark ? DarkTheme : LightTheme;
  return { theme, isDark, colorScheme };
};
