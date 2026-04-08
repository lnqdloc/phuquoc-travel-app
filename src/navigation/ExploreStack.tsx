import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ExploreScreen } from '@/screens/ExploreScreen';
import { PlaceDetailScreen } from '@/screens/PlaceDetailScreen';
import type { ExploreStackParamList } from './types';

const Stack = createNativeStackNavigator<ExploreStackParamList>();

export const ExploreStack: React.FC = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Explore" component={ExploreScreen} />
    <Stack.Screen name="PlaceDetail" component={PlaceDetailScreen} />
  </Stack.Navigator>
);
