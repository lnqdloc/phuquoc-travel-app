import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { PLACE_CATEGORIES } from '@/constants';

interface CategoryGridProps {
  onCategoryPress: (categoryId: string) => void;
}

export const CategoryGrid: React.FC<CategoryGridProps> = ({ onCategoryPress }) => (
  <View className="px-5 mb-5">
    <Text className="text-xl font-bold text-neutral-900 dark:text-white mb-3">Danh mục</Text>
    <View className="flex-row flex-wrap gap-3">
      {PLACE_CATEGORIES.map(cat => (
        <TouchableOpacity
          key={cat.id}
          onPress={() => onCategoryPress(cat.id)}
          activeOpacity={0.8}
          className="bg-white dark:bg-neutral-800 rounded-2xl p-4 items-center justify-center"
          style={{
            width: '30%',
            shadowColor: '#000',
            shadowOpacity: 0.06,
            shadowRadius: 6,
            elevation: 2,
          }}
        >
          <Text className="text-3xl mb-1">{cat.icon}</Text>
          <Text className="text-xs font-medium text-neutral-700 dark:text-neutral-300 text-center">
            {cat.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  </View>
);
