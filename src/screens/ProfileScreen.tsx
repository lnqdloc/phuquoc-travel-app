import React from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '@/store';
import { Button, ScreenContainer, Icon, IconName } from '@/components';
import { changeLanguage } from '@/locales';

interface MenuItem {
  id: string;
  icon: IconName;
  labelKey: string;
  color: string;
}

const MENU_ITEMS: MenuItem[] = [
  { id: 'fav', icon: 'heart-outline', labelKey: 'profile.menu.favorites', color: '#ef4444' },
  { id: 'notif', icon: 'notifications-outline', labelKey: 'profile.menu.notifications', color: '#1e78e7' },
  { id: 'dark', icon: 'moon-outline', labelKey: 'profile.menu.darkMode', color: '#6366f1' },
  { id: 'lang', icon: 'language-outline', labelKey: 'profile.menu.language', color: '#10b981' },
  { id: 'settings', icon: 'settings-outline', labelKey: 'profile.menu.settings', color: '#64748b' },
  { id: 'help', icon: 'help-circle-outline', labelKey: 'profile.menu.help', color: '#f59e0b' },
];

export const ProfileScreen: React.FC = () => {
  const { t, i18n } = useTranslation();
  const { user, isAuthenticated, logout, isLoading } = useAuthStore();

  const handleLanguageSwitch = () => {
    Alert.alert(
      t('profile.menu.language'),
      t('common.confirm'),
      [
        { text: 'Tiếng Việt', onPress: () => changeLanguage('vi') },
        { text: 'English', onPress: () => changeLanguage('en') },
        { text: t('common.cancel'), style: 'cancel' }
      ]
    );
  };

  const handleMenuPress = (id: string) => {
    if (id === 'lang') handleLanguageSwitch();
  };

  if (!isAuthenticated) {
    return (
      <ScreenContainer className="items-center justify-center px-8">
        <View className="w-24 h-24 bg-neutral-100 dark:bg-neutral-800 rounded-full items-center justify-center mb-6">
          <Icon name="person-outline" size={48} color="#94a3b8" />
        </View>
        <Text className="text-2xl font-bold text-neutral-900 dark:text-white mb-2 text-center">
          {t('profile.notLoggedIn')}
        </Text>
        <Text className="text-neutral-500 text-center mb-8 leading-5">
          {t('profile.loginSub')}
        </Text>
        <Button label={t('common.login')} variant="primary" fullWidth onPress={() => {}} className="mb-3" />
        <Button label={t('profile.registerNew')} variant="ghost" fullWidth onPress={() => {}} />

        <TouchableOpacity onPress={handleLanguageSwitch} className="mt-8 flex-row items-center bg-neutral-100 dark:bg-neutral-800 px-4 py-2 rounded-full">
          <Icon name="language" size={16} color="#64748b" />
          <Text className="ml-2 font-bold text-neutral-600 uppercase italic">
            {i18n.language}
          </Text>
        </TouchableOpacity>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer scrollable statusBarColor="dark">
      <View className="px-6 pt-6">
        <Text className="text-3xl font-extrabold text-neutral-900 dark:text-white mb-8">{t('profile.title')}</Text>

        {/* User Card */}
        <View className="bg-white dark:bg-neutral-800 rounded-3xl p-6 flex-row items-center mb-8 shadow-soft border border-neutral-100 dark:border-neutral-700">
          <View className="w-20 h-20 rounded-full bg-primary-50 dark:bg-primary-900/30 items-center justify-center mr-5 border-4 border-white dark:border-neutral-800 shadow-soft">
            <Icon name="person" size={36} color="#1e78e7" />
          </View>
          <View className="flex-1">
            <Text className="text-xl font-bold text-neutral-900 dark:text-white mb-1">{user?.name}</Text>
            <View className="flex-row items-center">
              <Icon name="mail-outline" size={14} color="#94a3b8" />
              <Text className="text-sm text-neutral-500 dark:text-neutral-400 ml-1.5">{user?.email}</Text>
            </View>
          </View>
          <TouchableOpacity className="p-2 bg-neutral-50 dark:bg-neutral-700 rounded-xl">
            <Icon name="create-outline" size={20} color="#1e78e7" />
          </TouchableOpacity>
        </View>

        {/* Stats Row */}
        <View className="flex-row mb-10 gap-4">
          {[
            { label: t('profile.trips'), value: '12' },
            { label: t('profile.reviews'), value: '24' },
            { label: t('profile.favorites'), value: '08' },
          ].map(stat => (
            <View key={stat.label} className="flex-1 bg-white dark:bg-neutral-800 rounded-3xl p-4 items-center shadow-soft border border-neutral-100 dark:border-neutral-700">
              <Text className="text-xl font-black text-primary-600 mb-1">{stat.value}</Text>
              <Text className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest">{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* Menu Section */}
        <View className="bg-white dark:bg-neutral-800 rounded-3xl overflow-hidden mb-8 shadow-soft border border-neutral-100 dark:border-neutral-700">
          {MENU_ITEMS.map((item, idx) => (
            <TouchableOpacity
              key={item.id}
              activeOpacity={0.7}
              onPress={() => handleMenuPress(item.id)}
              className={`flex-row items-center px-5 py-4.5 ${
                idx < MENU_ITEMS.length - 1 ? 'border-b border-neutral-50 dark:border-neutral-700' : ''
              }`}
            >
              <View className="w-10 h-10 rounded-xl items-center justify-center mr-4" style={{ backgroundColor: item.color + '10' }}>
                <Icon name={item.icon} size={20} color={item.color} />
              </View>
              <Text className="flex-1 text-base font-medium text-neutral-700 dark:text-neutral-200">{t(item.labelKey)}</Text>
              {item.id === 'lang' && (
                <Text className="mr-2 text-xs font-bold text-neutral-400 uppercase">{i18n.language}</Text>
              )}
              <Icon name="chevron-forward" size={18} color="#cbd5e1" />
            </TouchableOpacity>
          ))}
        </View>

        {/* Danger Zone */}
        <View className="mb-12">
          <Button 
            label={t('common.logout')} 
            variant="ghost" 
            leftIcon="log-out-outline"
            fullWidth 
            isLoading={isLoading} 
            onPress={logout}
          />
        </View>

        <Text className="text-center text-xs text-neutral-400 mb-8 uppercase tracking-widest">
          Version 1.0.0 (Expo)
        </Text>
      </View>
    </ScreenContainer>
  );
};
