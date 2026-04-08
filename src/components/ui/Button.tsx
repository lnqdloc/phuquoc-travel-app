import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  TouchableOpacityProps,
  View,
} from 'react-native';
import { Icon, IconName } from './Icon';

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps extends TouchableOpacityProps {
  label: string;
  variant?: Variant;
  size?: Size;
  isLoading?: boolean;
  fullWidth?: boolean;
  leftIcon?: IconName;
  rightIcon?: IconName;
}

const variantClasses: Record<Variant, { container: string; text: string; icon: string }> = {
  primary: {
    container: 'bg-primary-600 border border-primary-600',
    text: 'text-white font-semibold',
    icon: '#ffffff',
  },
  secondary: {
    container: 'bg-secondary-500 border border-secondary-500',
    text: 'text-white font-semibold',
    icon: '#ffffff',
  },
  outline: {
    container: 'bg-transparent border border-primary-600',
    text: 'text-primary-600 font-semibold',
    icon: '#1e78e7',
  },
  ghost: {
    container: 'bg-transparent border border-transparent',
    text: 'text-primary-600 font-medium',
    icon: '#1e78e7',
  },
};

const sizeClasses: Record<Size, { container: string; text: string; iconSize: number }> = {
  sm: { container: 'px-3 py-1.5 rounded-lg', text: 'text-sm', iconSize: 16 },
  md: { container: 'px-4 py-2.5 rounded-xl', text: 'text-base', iconSize: 20 },
  lg: { container: 'px-6 py-4 rounded-2xl', text: 'text-lg', iconSize: 24 },
};

export const Button: React.FC<ButtonProps> = ({
  label,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
  disabled,
  ...props
}) => {
  const { container, text, icon: iconColor } = variantClasses[variant];
  const { container: sizeContainer, text: sizeText, iconSize } = sizeClasses[size];
  const isDisabled = disabled || isLoading;

  return (
    <TouchableOpacity
      className={`flex-row items-center justify-center ${container} ${sizeContainer} ${
        fullWidth ? 'w-full' : ''
      } ${isDisabled ? 'opacity-50' : 'active:opacity-80'}`}
      disabled={isDisabled}
      activeOpacity={0.8}
      {...props}
    >
      {isLoading ? (
        <ActivityIndicator size="small" color={iconColor} />
      ) : (
        <View className="flex-row items-center">
          {leftIcon && (
            <Icon 
              name={leftIcon} 
              size={iconSize} 
              color={iconColor} 
              className="mr-2" 
            />
          )}
          <Text className={`${text} ${sizeText}`}>{label}</Text>
          {rightIcon && (
            <Icon 
              name={rightIcon} 
              size={iconSize} 
              color={iconColor} 
              className="ml-2" 
            />
          )}
        </View>
      )}
    </TouchableOpacity>
  );
};
