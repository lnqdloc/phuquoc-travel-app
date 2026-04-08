import React from 'react';
import { View, Animated } from 'react-native';
import { useSkeletonAnimation } from '@/hooks/useSkeletonAnimation';

interface SkeletonProps {
  width?: number | string;
  height?: number;
  borderRadius?: number;
  className?: string;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  width = '100%',
  height = 20,
  borderRadius = 8,
  className = '',
}) => {
  const opacity = useSkeletonAnimation();

  return (
    <Animated.View
      className={className}
      style={{
        width: width as any,
        height,
        borderRadius,
        opacity,
        backgroundColor: '#cbd5e1', // default neutral-300 tone
      }}
    />
  );
};

export const PlaceCardSkeleton: React.FC = () => (
  <View className="bg-white dark:bg-neutral-800 rounded-2xl mr-4 overflow-hidden" style={{ width: 220 }}>
    <Skeleton height={160} borderRadius={0} />
    <View className="p-3">
      <Skeleton height={18} width="80%" borderRadius={6} />
      <View className="h-2" />
      <Skeleton height={14} width="50%" borderRadius={6} />
      <View className="h-2" />
      <Skeleton height={14} width="40%" borderRadius={6} />
    </View>
  </View>
);

export const ListSkeletons: React.FC<{ count?: number }> = ({ count = 3 }) => (
  <View className="flex-row px-4">
    {Array.from({ length: count }).map((_, i) => (
      <PlaceCardSkeleton key={i} />
    ))}
  </View>
);
