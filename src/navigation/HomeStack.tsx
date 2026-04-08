import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeScreen } from '@/screens/HomeScreen';
import { PlaceDetailScreen } from '@/screens/PlaceDetailScreen';
import type { HomeStackParamList } from './types';

const Stack = createNativeStackNavigator<HomeStackParamList>();

export const HomeStack: React.FC = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Home" component={HomeScreen} />
    <Stack.Screen
      name="PlaceDetail"
      component={PlaceDetailScreen}
      options={({ route }) => ({ title: route.params.placeName })}
    />
  </Stack.Navigator>
);
