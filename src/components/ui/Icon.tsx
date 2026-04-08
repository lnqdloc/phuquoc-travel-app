import React from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks';

export type IconName = keyof typeof Ionicons.glyphMap;

interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
  className?: string;
}

export const Icon: React.FC<IconProps> = ({
  name,
  size = 24,
  color,
  className = '',
}) => {
  const { theme } = useTheme();
  
  return (
    <Ionicons
      name={name}
      size={size}
      color={color || theme.text}
      className={className}
    />
  );
};
