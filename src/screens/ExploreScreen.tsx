import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { usePlaces } from '@/services/query';
import { PlaceCard, Badge, ListSkeletons, EmptyState, ErrorState, ScreenContainer, Icon } from '@/components';
import { PLACE_CATEGORIES } from '@/constants';
import { Place } from '@/utils';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { ExploreStackParamList } from '@/navigation/types';

type Props = NativeStackScreenProps<ExploreStackParamList, 'Explore'>;

export const ExploreScreen: React.FC<Props> = ({ navigation }) => {
  const { t } = useTranslation();
  const [activeCategory, setActiveCategory] = useState<string | undefined>(undefined);
  const [search, setSearch] = useState('');

  const { data, isLoading, isError, refetch } = usePlaces(activeCategory);

  const filtered = (data?.data ?? []).filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const handlePlacePress = (place: Place) => {
    navigation.navigate('PlaceDetail', { placeId: place.id, placeName: place.name });
  };

  return (
    <ScreenContainer statusBarColor="dark">
      {/* ── Header ── */}
      <View className="px-6 pt-6 pb-4">
        <Text className="text-3xl font-extrabold text-neutral-900 dark:text-white mb-6">
          {t('explore.title')}
        </Text>

        {/* Search */}
        <View className="flex-row items-center bg-white dark:bg-neutral-800 rounded-2xl px-4 py-3.5 shadow-soft border border-neutral-100 dark:border-neutral-700">
          <Icon name="search-outline" size={20} color="#94a3b8" />
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder={t('explore.searchPlaceholder')}
            placeholderTextColor="#94a3b8"
            className="flex-1 ml-3 text-base text-neutral-900 dark:text-white"
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Icon name="close-circle" size={20} color="#cbd5e1" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* ── Category Filter ── */}
      <View className="mb-4">
        <FlatList
          data={[{ id: undefined, label: t('explore.all'), icon: 'earth-outline' }, ...PLACE_CATEGORIES] as any[]}
          keyExtractor={(_, i) => String(i)}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 24 }}
          renderItem={({ item }) => (
            <Badge
              label={item.label}
              active={activeCategory === item.id}
              onPress={() => setActiveCategory(item.id)}
              icon={item.icon}
            />
          )}
        />
      </View>

      {/* ── Results ── */}
      {isError ? (
        <View className="px-6">
          <ErrorState onRetry={refetch} />
        </View>
      ) : isLoading ? (
        <View className="px-6">
          {Array.from({ length: 5 }).map((_, i) => (
            <View key={i} className="bg-white dark:bg-neutral-800 rounded-2xl mb-4 h-28 shadow-soft" />
          ))}
        </View>
      ) : filtered.length === 0 ? (
        <EmptyState
          icon="search-outline"
          title={t('explore.noResults')}
          description={t('explore.noResultsSub', { search })}
        />
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <PlaceCard place={item} onPress={() => handlePlacePress(item)} variant="compact" />
          )}
          contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 32, paddingTop: 8 }}
          showsVerticalScrollIndicator={false}
        />
      )}
    </ScreenContainer>
  );
};
