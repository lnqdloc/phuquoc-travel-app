import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { usePlace } from '@/services/query';
import { Button, ErrorState, ListSkeletons, ScreenContainer, Icon } from '@/components';
import { formatCurrency } from '@/utils';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { HomeStackParamList } from '@/navigation/types';

type Props = NativeStackScreenProps<HomeStackParamList, 'PlaceDetail'>;

export const PlaceDetailScreen: React.FC<Props> = ({ route, navigation }) => {
  const { t } = useTranslation();
  const { placeId } = route.params;
  const { data: place, isLoading, isError, refetch } = usePlace(placeId);

  if (isError) return <ScreenContainer><ErrorState onRetry={refetch} /></ScreenContainer>;
  if (isLoading || !place) return <ScreenContainer><ListSkeletons /></ScreenContainer>;

  return (
    <ScreenContainer withSafeArea={false} scrollable statusBarColor="auto">
      {/* ── Header Image ── */}
      <View className="h-[450px] relative">
        <Image
          source={{ uri: place.imageUrl }}
          className="w-full h-full"
          resizeMode="cover"
        />
        
        {/* Navigation Buttons */}
        <View className="absolute top-12 left-6 right-6 flex-row justify-between items-center">
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            className="w-11 h-11 bg-white/90 dark:bg-black/30 rounded-full items-center justify-center border border-white/20"
          >
            <Icon name="chevron-back" size={24} />
          </TouchableOpacity>
          <View className="flex-row gap-3">
            <TouchableOpacity className="w-11 h-11 bg-white/90 dark:bg-black/30 rounded-full items-center justify-center border border-white/20">
              <Icon name="share-outline" size={22} />
            </TouchableOpacity>
            <TouchableOpacity className="w-11 h-11 bg-white/90 dark:bg-black/30 rounded-full items-center justify-center border border-white/20">
              <Icon name="heart-outline" size={22} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Floating Price/Badge */}
        <View className="absolute bottom-6 left-6 right-6 flex-row justify-between items-center bg-transparent">
          <View className="bg-primary-600 px-4 py-2 rounded-2xl shadow-large">
            <Text className="text-white font-bold text-lg">
              {place.price === 0 ? t('common.free') : formatCurrency(place.price)}
            </Text>
          </View>
        </View>
      </View>

      {/* ── Content ── */}
      <View className="px-6 pt-8 pb-32">
        <View className="flex-row justify-between items-start mb-4">
          <View className="flex-1 mr-4">
            <Text className="text-3xl font-bold text-neutral-900 dark:text-white leading-tight mb-2">
              {place.name}
            </Text>
            <View className="flex-row items-center">
              <Icon name="location" size={16} color="#3b96f2" />
              <Text className="text-base text-neutral-500 dark:text-neutral-400 ml-1.5 underline">
                {place.location.address}
              </Text>
            </View>
          </View>
          <View className="items-center bg-neutral-50 dark:bg-neutral-800 p-2.5 rounded-2xl border border-neutral-100 dark:border-neutral-700">
            <View className="flex-row items-center mb-0.5">
              <Icon name="star" size={16} color="#f59e0b" />
              <Text className="text-lg font-bold text-neutral-900 dark:text-white ml-1">
                {place.rating}
              </Text>
            </View>
            <Text className="text-[10px] text-neutral-500 font-bold uppercase tracking-wider">
              {place.reviewCount} {t('placeDetail.reviews')}
            </Text>
          </View>
        </View>

        {/* Tags */}
        <View className="flex-row flex-wrap gap-2 mb-8">
          {(place.tags || []).map(tag => (
            <View key={tag} className="bg-neutral-100 dark:bg-neutral-800 px-3 py-1.5 rounded-xl">
              <Text className="text-xs text-neutral-600 dark:text-neutral-300 font-medium">#{tag}</Text>
            </View>
          ))}
        </View>

        {/* Description Section */}
        <View className="mb-8">
          <Text className="text-xl font-bold text-neutral-900 dark:text-white mb-3">{t('placeDetail.about')}</Text>
          <Text className="text-base text-neutral-600 dark:text-neutral-400 leading-6">
            {place.description}
          </Text>
        </View>

        {/* Info Grid */}
        <View className="flex-row justify-between mb-8 bg-neutral-50 dark:bg-neutral-800/50 p-4 rounded-3xl border border-neutral-100 dark:border-neutral-700">
          <View className="items-center flex-1">
            <Icon name="time-outline" size={24} color="#1e78e7" className="mb-1" />
            <Text className="text-xs text-neutral-500">{t('placeDetail.openingHours')}</Text>
            <Text className="text-sm font-bold text-neutral-900 dark:text-white mt-0.5">08:00 - 22:00</Text>
          </View>
          <View className="w-[1px] h-full bg-neutral-200 dark:bg-neutral-700 mx-2" />
          <View className="items-center flex-1">
            <Icon name="wifi-outline" size={24} color="#1e78e7" className="mb-1" />
            <Text className="text-xs text-neutral-500">{t('placeDetail.amenities')}</Text>
            <Text className="text-sm font-bold text-neutral-900 dark:text-white mt-0.5">{t('placeDetail.freeWifi')}</Text>
          </View>
          <View className="w-[1px] h-full bg-neutral-200 dark:bg-neutral-700 mx-2" />
          <View className="items-center flex-1">
            <Icon name="map-outline" size={24} color="#1e78e7" className="mb-1" />
            <Text className="text-xs text-neutral-500">{t('placeDetail.map')}</Text>
            <Text className="text-sm font-bold text-neutral-900 dark:text-white mt-0.5">Dương Đông</Text>
          </View>
        </View>
      </View>

      {/* ── Fixed Bottom Footer ── */}
      <View className="absolute bottom-0 left-0 right-0 bg-white dark:bg-neutral-900 p-6 pt-4 border-t border-neutral-100 dark:border-neutral-800 shadow-large">
        <View className="flex-row gap-4">
          <TouchableOpacity className="w-14 h-14 bg-neutral-100 dark:bg-neutral-800 rounded-2xl items-center justify-center">
            <Icon name="bookmark-outline" size={24} color="#1e78e7" />
          </TouchableOpacity>
          <Button
            label={t('booking.bookNow')}
            className="flex-1 h-14"
            size="lg"
            onPress={() => {}}
            rightIcon="arrow-forward"
          />
        </View>
      </View>
    </ScreenContainer>
  );
};
