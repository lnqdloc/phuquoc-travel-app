import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Icon, IconName } from './Icon';

interface BadgeProps {
  label: string;
  onPress?: () => void;
  active?: boolean;
  icon?: IconName;
}

export const Badge: React.FC<BadgeProps> = ({ label, onPress, active = false, icon }) => {
  const Wrapper = onPress ? TouchableOpacity : View;
  
  return (
    <Wrapper
      onPress={onPress}
      className={`px-4 py-2 rounded-2xl mr-3 flex-row items-center border ${
        active
          ? 'bg-primary-600 border-primary-600'
          : 'bg-white border-neutral-100 dark:bg-neutral-800 dark:border-neutral-700'
      }`}
      activeOpacity={0.7}
    >
      {icon && (
        <Icon 
          name={icon} 
          size={14} 
          color={active ? '#ffffff' : '#64748b'} 
          className="mr-1.5"
        />
      )}
      <Text
        className={`text-sm font-semibold ${
          active ? 'text-white' : 'text-neutral-600 dark:text-neutral-300'
        }`}
      >
        {label}
      </Text>
    </Wrapper>
  );
};
