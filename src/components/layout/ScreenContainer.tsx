import React from 'react';
import { View, ScrollView, ViewProps } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useTheme } from '@/hooks';

interface ScreenContainerProps extends ViewProps {
  children: React.ReactNode;
  scrollable?: boolean;
  withSafeArea?: boolean;
  statusBarColor?: 'light' | 'dark' | 'auto';
  className?: string;
  contentContainerClassName?: string;
}

export const ScreenContainer: React.FC<ScreenContainerProps> = ({
  children,
  scrollable = false,
  withSafeArea = true,
  statusBarColor = 'auto',
  className = '',
  contentContainerClassName = '',
  ...props
}) => {
  const { isDark } = useTheme();
  
  const Container = withSafeArea ? SafeAreaView : View;
  const Wrapper = scrollable ? ScrollView : View;
  
  const resolvedStatusStyle = statusBarColor === 'auto' 
    ? (isDark ? 'light' : 'dark') 
    : statusBarColor;

  return (
    <Container 
      className={`flex-1 bg-neutral-50 dark:bg-neutral-900 ${className}`}
      {...props}
    >
      <StatusBar style={resolvedStatusStyle} />
      <Wrapper 
        className="flex-1"
        showsVerticalScrollIndicator={false}
        {...(scrollable ? { contentContainerClassName } : {})}
      >
        {children}
      </Wrapper>
    </Container>
  );
};
