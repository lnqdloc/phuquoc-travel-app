import React from 'react';
import { View, Text } from 'react-native';
import { Icon, IconName } from './Icon';

interface EmptyStateProps {
  icon?: IconName;
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon = 'leaf-outline',
  title,
  description,
  action,
}) => (
  <View className="flex-1 items-center justify-center py-16 px-10">
    <View className="w-24 h-24 bg-neutral-100 dark:bg-neutral-800 rounded-full items-center justify-center mb-6">
      <Icon name={icon} size={48} color="#94a3b8" />
    </View>
    <Text className="text-xl font-bold text-neutral-900 dark:text-white text-center mb-2">
      {title}
    </Text>
    {description && (
      <Text className="text-sm text-neutral-500 dark:text-neutral-400 text-center mb-8 leading-5">
        {description}
      </Text>
    )}
    {action}
  </View>
);
