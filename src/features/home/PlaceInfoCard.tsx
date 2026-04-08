import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Place } from '@/utils/types';
import { formatCurrency } from '@/utils';

interface PlaceInfoCardProps {
  place: Place;
  onBookmarkPress?: () => void;
}

export const PlaceInfoCard: React.FC<PlaceInfoCardProps> = ({ place, onBookmarkPress }) => (
  <View
    className="bg-white dark:bg-neutral-800 rounded-2xl p-4 mx-5 mb-4"
    style={{ shadowColor: '#000', shadowOpacity: 0.07, shadowRadius: 10, elevation: 3 }}
  >
    <View className="flex-row items-center justify-between mb-2">
      <View className="flex-row items-center">
        <Text className="text-yellow-400 text-lg">{'★'.repeat(Math.round(place.rating))}</Text>
        <Text className="text-sm font-bold text-neutral-700 dark:text-neutral-300 ml-1">
          {place.rating}
        </Text>
        <Text className="text-xs text-neutral-400 ml-1">({place.reviewCount} đánh giá)</Text>
      </View>
      <TouchableOpacity onPress={onBookmarkPress}>
        <Text className="text-2xl">{place.isBookmarked ? '❤️' : '🤍'}</Text>
      </TouchableOpacity>
    </View>

    <Text className="text-xs text-neutral-500 dark:text-neutral-400">📍 {place.location.address}</Text>

    <View className="flex-row items-baseline mt-2">
      <Text className="text-xl font-extrabold text-primary-600">
        {place.price === 0 ? 'Miễn phí' : formatCurrency(place.price)}
      </Text>
      {place.price > 0 && <Text className="text-xs text-neutral-400 ml-1">/người</Text>}
    </View>
  </View>
);
