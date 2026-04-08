import React from 'react';
import { View, Text, TouchableOpacity, FlatList } from 'react-native';
import { useAuthStore } from '@/store';
import { EmptyState } from '@/components/ui/EmptyState';
import { Button } from '@/components/ui/Button';
import { formatDate, formatCurrency } from '@/utils';

const MOCK_BOOKINGS = [
  {
    id: 'b1',
    placeName: 'InterContinental Phú Quốc',
    checkIn: '2026-05-01',
    checkOut: '2026-05-04',
    guests: 2,
    totalPrice: 15000000,
    status: 'confirmed' as const,
  },
];

const STATUS_CONFIG = {
  confirmed: { label: 'Đã xác nhận', bg: 'bg-green-100', text: 'text-green-700' },
  pending: { label: 'Chờ xác nhận', bg: 'bg-yellow-100', text: 'text-yellow-700' },
  cancelled: { label: 'Đã huỷ', bg: 'bg-red-100', text: 'text-red-700' },
  completed: { label: 'Hoàn thành', bg: 'bg-neutral-100', text: 'text-neutral-600' },
};

export const BookingList: React.FC = () => {
  const isAuthenticated = useAuthStore(s => s.isAuthenticated);

  if (!isAuthenticated) {
    return (
      <EmptyState
        icon="🎫"
        title="Chưa đăng nhập"
        description="Đăng nhập để xem các đặt chỗ của bạn"
        action={<Button label="Đăng nhập" variant="primary" onPress={() => {}} />}
      />
    );
  }

  if (MOCK_BOOKINGS.length === 0) {
    return (
      <EmptyState
        icon="📋"
        title="Chưa có đặt chỗ nào"
        description="Khám phá và đặt chỗ tại những địa điểm tuyệt vời"
        action={<Button label="Khám phá ngay" variant="primary" onPress={() => {}} />}
      />
    );
  }

  return (
    <FlatList
      data={MOCK_BOOKINGS}
      keyExtractor={item => item.id}
      contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 8, paddingBottom: 20 }}
      renderItem={({ item }) => {
        const statusCfg = STATUS_CONFIG[item.status];
        return (
          <TouchableOpacity
            activeOpacity={0.85}
            className="bg-white dark:bg-neutral-800 rounded-2xl p-4 mb-3"
            style={{ shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 8, elevation: 2 }}
          >
            <View className="flex-row justify-between items-start mb-3">
              <Text className="text-base font-bold text-neutral-900 dark:text-white flex-1 mr-2" numberOfLines={1}>
                {item.placeName}
              </Text>
              <View className={`px-2.5 py-1 rounded-full ${statusCfg.bg}`}>
                <Text className={`text-xs font-semibold ${statusCfg.text}`}>{statusCfg.label}</Text>
              </View>
            </View>

            <View className="flex-row gap-4 mb-3">
              <View>
                <Text className="text-xs text-neutral-400">Nhận phòng</Text>
                <Text className="text-sm font-semibold text-neutral-800 dark:text-white">
                  {formatDate(item.checkIn)}
                </Text>
              </View>
              <View>
                <Text className="text-xs text-neutral-400">Trả phòng</Text>
                <Text className="text-sm font-semibold text-neutral-800 dark:text-white">
                  {formatDate(item.checkOut)}
                </Text>
              </View>
              <View>
                <Text className="text-xs text-neutral-400">Khách</Text>
                <Text className="text-sm font-semibold text-neutral-800 dark:text-white">
                  {item.guests} người
                </Text>
              </View>
            </View>

            <View className="border-t border-neutral-100 dark:border-neutral-700 pt-3 flex-row justify-between items-center">
              <Text className="text-xs text-neutral-400">Tổng tiền</Text>
              <Text className="text-base font-extrabold text-primary-600">
                {formatCurrency(item.totalPrice)}
              </Text>
            </View>
          </TouchableOpacity>
        );
      }}
    />
  );
};
