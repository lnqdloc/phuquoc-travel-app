import { useQuery, useInfiniteQuery } from '@tanstack/react-query';
import { placesApi } from '@/services/api';
import { QUERY_KEYS } from '@/constants';

// --- Mock data (dùng khi chưa có API thật) ---
const MOCK_PLACES = [
  {
    id: '1',
    name: 'Bãi Sao Beach',
    description: 'Bãi biển đẹp nhất Phú Quốc với cát trắng mịn và nước trong vắt xanh biếc.',
    category: 'beach',
    rating: 4.9,
    reviewCount: 1240,
    price: 0,
    currency: 'VND',
    imageUrl: 'https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?w=800',
    images: ['https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?w=800'],
    location: { address: 'An Thới, Phú Quốc', lat: 10.049, lng: 103.969 },
    tags: ['beach', 'swimming', 'sunset'],
  },
  {
    id: '2',
    name: 'Vinpearl Safari',
    description: 'Công viên safari lớn nhất Đông Nam Á với hơn 3000 động vật quý hiếm.',
    category: 'activity',
    rating: 4.7,
    reviewCount: 876,
    price: 600000,
    currency: 'VND',
    imageUrl: 'https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?w=800',
    images: ['https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?w=800'],
    location: { address: 'Bắc Đảo, Phú Quốc', lat: 10.326, lng: 103.876 },
    tags: ['family', 'animal', 'nature'],
  },
  {
    id: '3',
    name: 'Dinh Cậu Night Market',
    description: 'Chợ đêm nhộn nhịp nhất Phú Quốc với đủ loại hải sản tươi sống và đồ lưu niệm.',
    category: 'restaurant',
    rating: 4.5,
    reviewCount: 2100,
    price: 200000,
    currency: 'VND',
    imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800',
    images: ['https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800'],
    location: { address: 'Dương Đông, Phú Quốc', lat: 10.216, lng: 103.958 },
    tags: ['food', 'nightlife', 'seafood'],
  },
  {
    id: '4',
    name: 'Rừng Nguyên Sinh Bắc Đảo',
    description: 'Khu rừng nhiệt đới nguyên sinh với đa dạng sinh học phong phú.',
    category: 'nature',
    rating: 4.6,
    reviewCount: 430,
    price: 150000,
    currency: 'VND',
    imageUrl: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=800',
    images: ['https://images.unsplash.com/photo-1448375240586-882707db888b?w=800'],
    location: { address: 'Bắc Đảo, Phú Quốc', lat: 10.4, lng: 103.85 },
    tags: ['nature', 'hiking', 'eco'],
  },
  {
    id: '5',
    name: 'InterContinental Phú Quốc',
    description: 'Resort sang trọng 5 sao với tầm nhìn ra Vịnh Thái Lan tuyệt đẹp.',
    category: 'resort',
    rating: 4.8,
    reviewCount: 650,
    price: 5000000,
    currency: 'VND',
    imageUrl: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800',
    images: ['https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800'],
    location: { address: 'Bãi Trường, Phú Quốc', lat: 10.14, lng: 103.96 },
    tags: ['luxury', 'resort', 'pool'],
  },
];

export const usePlaces = (category?: string) => {
  return useQuery({
    queryKey: [QUERY_KEYS.PLACES, category],
    queryFn: async () => {
      // TODO: uncomment khi có API thật
      // return placesApi.getAll({ category });

      // Mock data
      await new Promise(resolve => setTimeout(resolve, 800));
      const filtered = category
        ? MOCK_PLACES.filter(p => p.category === category)
        : MOCK_PLACES;
      return { data: filtered, total: filtered.length, page: 1, limit: 10, hasMore: false };
    },
    staleTime: 5 * 60 * 1000, // 5 phút
  });
};

export const usePlace = (id: string) => {
  return useQuery({
    queryKey: [QUERY_KEYS.PLACE_DETAIL, id],
    queryFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 500));
      const place = MOCK_PLACES.find(p => p.id === id);
      if (!place) throw new Error('Place not found');
      return place;
    },
    enabled: !!id,
  });
};

export const useFeaturedPlaces = () => {
  return useQuery({
    queryKey: [QUERY_KEYS.PLACES, 'featured'],
    queryFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 600));
      const data = MOCK_PLACES.slice(0, 3);
      return { data, success: true };
    },
    staleTime: 10 * 60 * 1000,
  });
};
