import React from 'react';
import { View, Text, ViewStyle } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Icon } from './Icon';
import { Button } from './Button';

interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
  style?: ViewStyle;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  message,
  onRetry,
  style,
}) => {
  const { t } = useTranslation();
  
  return (
    <View className="items-center justify-center py-16 px-10" style={style}>
      <View className="w-20 h-20 bg-red-50 dark:bg-red-900/20 rounded-full items-center justify-center mb-6">
        <Icon name="alert-circle-outline" size={40} color="#ef4444" />
      </View>
      <Text className="text-xl font-bold text-neutral-900 dark:text-white text-center mb-2">
        {t('common.errorOccurred')}
      </Text>
      <Text className="text-sm text-neutral-500 dark:text-neutral-400 text-center mb-8 leading-5">
        {message || t('common.errorOccurred')}
      </Text>
      {onRetry && (
        <Button 
          label={t('common.retry')} 
          onPress={onRetry} 
          variant="outline" 
          leftIcon="refresh-outline"
        />
      )}
    </View>
  );
};
