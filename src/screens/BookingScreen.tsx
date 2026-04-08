import React from 'react';
import { View, Text } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '@/store';
import { EmptyState, Button, ScreenContainer } from '@/components';

export const BookingScreen: React.FC = () => {
  const { t } = useTranslation();
  const isAuthenticated = useAuthStore(s => s.isAuthenticated);

  return (
    <ScreenContainer statusBarColor="dark">
      <View className="px-6 pt-6 pb-2">
        <Text className="text-3xl font-extrabold text-neutral-900 dark:text-white">
          {t('booking.title')}
        </Text>
      </View>

      {!isAuthenticated ? (
        <EmptyState
          icon="lock-closed-outline"
          title={t('booking.loginRequired')}
          description={t('booking.loginRequiredSub')}
          action={<Button label={t('booking.loginButton')} variant="primary" leftIcon="log-in-outline" onPress={() => {}} />}
        />
      ) : (
        <EmptyState
          icon="ticket-outline"
          title={t('booking.emptyTitle')}
          description={t('booking.emptySub')}
          action={<Button label={t('booking.exploreNow')} variant="primary" leftIcon="search" onPress={() => {}} />}
        />
      )}
    </ScreenContainer>
  );
};
