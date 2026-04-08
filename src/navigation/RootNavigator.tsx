import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@/hooks';
import { HomeStack } from './HomeStack';
import { ExploreStack } from './ExploreStack';
import { BookingScreen } from '@/screens/BookingScreen';
import { ProfileScreen } from '@/screens/ProfileScreen';
import { Icon, IconName } from '@/components';
import type { RootTabParamList } from './types';

const Tab = createBottomTabNavigator<RootTabParamList>();

interface TabItem {
  name: keyof RootTabParamList;
  label: string;
  icon: IconName;
  activeIcon: IconName;
  component: React.ComponentType<any>;
}

export const RootNavigator: React.FC = () => {
  const { t } = useTranslation();
  const { theme, isDark } = useTheme();

  const TAB_CONFIG: TabItem[] = [
    { name: 'HomeTab', label: t('home.title'), icon: 'home-outline', activeIcon: 'home', component: HomeStack },
    { name: 'ExploreTab', label: t('explore.title'), icon: 'compass-outline', activeIcon: 'compass', component: ExploreStack },
    { name: 'BookingTab', label: t('booking.title'), icon: 'ticket-outline', activeIcon: 'ticket', component: BookingScreen },
    { name: 'ProfileTab', label: t('profile.title'), icon: 'person-outline', activeIcon: 'person', component: ProfileScreen },
  ];

  return (
    <Tab.Navigator
      screenOptions={({ route }) => {
        const tabConfig = TAB_CONFIG.find(t => t.name === route.name);
        return {
          headerShown: false,
          tabBarLabel: tabConfig?.label,
          tabBarIcon: ({ focused, color, size }) => (
            <Icon 
              name={focused ? (tabConfig?.activeIcon || 'home') : (tabConfig?.icon || 'home-outline')} 
              size={24} 
              color={color} 
            />
          ),
          tabBarLabelStyle: {
            fontSize: 10,
            fontWeight: '700',
            marginBottom: 6,
          },
          tabBarStyle: {
            backgroundColor: isDark ? '#0f172a' : '#ffffff',
            borderTopWidth: 1,
            borderTopColor: isDark ? '#1e293b' : '#f1f5f9',
            height: 85,
            paddingTop: 12,
            paddingBottom: 24,
            elevation: 0,
            shadowOpacity: 0,
          },
          tabBarActiveTintColor: theme.primary,
          tabBarInactiveTintColor: '#94a3b8',
        };
      }}
    >
      {TAB_CONFIG.map(({ name, component }) => (
        <Tab.Screen key={name} name={name} component={component} />
      ))}
    </Tab.Navigator>
  );
};
