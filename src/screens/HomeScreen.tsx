import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { useFeaturedPlaces, usePlaces } from '@/services/query';
import { PlaceCard, Badge, ListSkeletons, ErrorState, ScreenContainer, Icon } from '@/components';
import { PLACE_CATEGORIES } from '@/constants';
import { Place } from '@/utils';
import { useAuthStore } from '@/store';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { HomeStackParamList } from '@/navigation/types';

type Props = NativeStackScreenProps<HomeStackParamList, 'Home'>;

export const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const { t } = useTranslation();
  const user = useAuthStore(s => s.user);
  const [search, setSearch] = useState('');

  const { data: featured, isLoading: featLoading, isError: featError, refetch: refetchFeat } = useFeaturedPlaces();
  const { data: nearbyData, isLoading: nearbyLoading, isError: nearbyError, refetch: refetchNearby } = usePlaces();

  const handlePlacePress = (place: Place) => {
    navigation.navigate('PlaceDetail', { placeId: place.id, placeName: place.name });
  };

  return (
    <ScreenContainer scrollable statusBarColor="dark">
      {/* ── Header Section ── */}
      <View className="px-6 pt-6 pb-4">
        <View className="flex-row justify-between items-center mb-6">
          <View>
            <Text className="text-neutral-500 dark:text-neutral-400 font-medium text-sm">
              {t('home.greeting', { name: user?.name ?? t('home.guest') })}
            </Text>
            <Text className="text-3xl font-extrabold text-neutral-900 dark:text-white leading-tight">
              {t('home.title')}{'\n'}
              <Text className="text-primary-600">{t('home.subtitle')}</Text>
            </Text>
          </View>
          <TouchableOpacity className="w-12 h-12 rounded-full bg-white dark:bg-neutral-800 items-center justify-center shadow-soft">
            <Icon name="notifications-outline" size={24} />
          </TouchableOpacity>
        </View>

        {/* Search bar */}
        <View className="flex-row items-center bg-white dark:bg-neutral-800 rounded-2xl px-4 py-3.5 shadow-soft border border-neutral-100 dark:border-neutral-700">
          <Icon name="search-outline" size={20} color="#94a3b8" />
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder={t('home.searchPlaceholder')}
            placeholderTextColor="#94a3b8"
            className="flex-1 ml-3 text-base text-neutral-900 dark:text-white"
          />
          <TouchableOpacity className="ml-2">
            <Icon name="options-outline" size={20} color="#3b96f2" />
          </TouchableOpacity>
        </View>
      </View>

      {/* ── Category Chips ── */}
      <View className="mb-8">
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={PLACE_CATEGORIES}
          keyExtractor={item => item.id}
          contentContainerStyle={{ paddingHorizontal: 24 }}
          renderItem={({ item }) => (
            <Badge 
              label={item.label} 
              onPress={() => {}} 
              icon="compass-outline"
            />
          )}
        />
      </View>

      {/* ── Featured Section ── */}
      <View className="mb-10">
        <View className="flex-row justify-between items-end px-6 mb-4">
          <View>
            <Text className="text-2xl font-bold text-neutral-900 dark:text-white">{t('home.featured')}</Text>
            <Text className="text-sm text-neutral-500">{t('home.featuredSub')}</Text>
          </View>
          <TouchableOpacity>
            <Text className="text-sm text-primary-600 font-bold">{t('common.seeAll')}</Text>
          </TouchableOpacity>
        </View>

        {featError ? (
          <ErrorState message={t('common.errorOccurred')} onRetry={refetchFeat} />
        ) : featLoading ? (
          <ListSkeletons count={3} />
        ) : (
          <FlatList
            data={featured?.data}
            keyExtractor={item => item.id}
            renderItem={({ item }) => (
              <PlaceCard place={item} onPress={() => handlePlacePress(item)} variant="horizontal" />
            )}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 24 }}
          />
        )}
      </View>

      {/* ── Nearby Section ── */}
      <View className="px-6 mb-12">
        <View className="flex-row justify-between items-end mb-5">
          <View>
            <Text className="text-2xl font-bold text-neutral-900 dark:text-white">{t('home.nearby')}</Text>
            <Text className="text-sm text-neutral-500">{t('home.nearbySub')}</Text>
          </View>
          <TouchableOpacity>
            <Text className="text-sm text-primary-600 font-bold">{t('common.seeAll')}</Text>
          </TouchableOpacity>
        </View>

        {nearbyError ? (
          <ErrorState message={t('common.errorOccurred')} onRetry={refetchNearby} />
        ) : nearbyLoading ? (
          <View>
            {Array.from({ length: 3 }).map((_, i) => (
              <View key={i} className="bg-white dark:bg-neutral-800 rounded-3xl mb-4 h-32 shadow-soft" />
            ))}
          </View>
        ) : (
          (nearbyData?.data ?? []).slice(0, 5).map(place => (
            <PlaceCard
              key={place.id}
              place={place}
              onPress={() => handlePlacePress(place)}
              variant="compact"
            />
          ))
        )}
      </View>
    </ScreenContainer>
  );
};
