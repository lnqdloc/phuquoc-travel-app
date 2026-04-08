import React from 'react';
import {
  TouchableOpacity,
  Text,
  View,
  Image,
  ImageBackground,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { Place } from '@/utils/types';
import { formatCurrency } from '@/utils';
import { Icon } from '../ui/Icon';

interface PlaceCardProps {
  place: Place;
  onPress: () => void;
  variant?: 'horizontal' | 'compact';
}

export const PlaceCard: React.FC<PlaceCardProps> = ({
  place,
  onPress,
  variant = 'horizontal',
}) => {
  const { t } = useTranslation();

  if (variant === 'horizontal') {
    return (
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.9}
        className="bg-white dark:bg-neutral-800 rounded-3xl mr-4 overflow-hidden shadow-soft"
        style={{ width: 240 }}
      >
        <ImageBackground
          source={{ uri: place.imageUrl }}
          className="h-44 justify-end"
          resizeMode="cover"
        >
          <View className="absolute top-3 right-3 bg-white/90 dark:bg-black/50 rounded-full px-2 py-1 flex-row items-center border border-white/20">
            <Icon name="star" size={12} color="#f59e0b" />
            <Text className="text-xs font-bold text-neutral-800 dark:text-white ml-1">
              {place.rating}
            </Text>
          </View>
        </ImageBackground>
        <View className="p-4">
          <Text className="text-base font-bold text-neutral-900 dark:text-white" numberOfLines={1}>
            {place.name}
          </Text>
          <View className="flex-row items-center mt-1">
            <Icon name="location-outline" size={12} color="#94a3b8" />
            <Text className="text-xs text-neutral-500 dark:text-neutral-400 ml-1 flex-1" numberOfLines={1}>
              {place.location.shortAddress || place.location.address}
            </Text>
          </View>
          <Text className="text-sm font-bold text-primary-600 mt-2">
            {place.price === 0 ? t('common.free') : formatCurrency(place.price)}
          </Text>
        </View>
      </TouchableOpacity>
    );
  }

  // compact variant (list row)
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.85}
      className="bg-white dark:bg-neutral-800 rounded-2xl mb-4 flex-row overflow-hidden shadow-soft border border-neutral-100 dark:border-neutral-800"
    >
      <Image
        source={{ uri: place.imageUrl }}
        className="w-24 h-24 rounded-xl m-2"
        resizeMode="cover"
      />
      <View className="flex-1 p-3 justify-between">
        <View>
          <Text className="text-base font-bold text-neutral-900 dark:text-white" numberOfLines={1}>
            {place.name}
          </Text>
          <View className="flex-row items-center mt-1">
            <Icon name="location-outline" size={10} color="#94a3b8" />
            <Text className="text-xs text-neutral-500 dark:text-neutral-400 ml-1" numberOfLines={1}>
              {place.location.address}
            </Text>
          </View>
        </View>
        <View className="flex-row items-center justify-between">
          <Text className="text-sm font-bold text-primary-600">
            {place.price === 0 ? t('common.free') : formatCurrency(place.price)}
          </Text>
          <View className="flex-row items-center bg-neutral-50 dark:bg-neutral-700/50 px-2 py-0.5 rounded-lg">
            <Icon name="star" size={10} color="#f59e0b" />
            <Text className="text-[10px] font-bold text-neutral-700 dark:text-neutral-300 ml-1">
              {place.rating}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};
