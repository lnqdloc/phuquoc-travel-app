export const APP_NAME = 'Phú Quốc Travel';

export const API_BASE_URL = 'https://api.phuquoctravel.vn/v1';

export const QUERY_KEYS = {
  PLACES: 'places',
  PLACE_DETAIL: 'place-detail',
  BOOKINGS: 'bookings',
  USER: 'user',
} as const;

export const STORAGE_KEYS = {
  ACCESS_TOKEN: '@access_token',
  REFRESH_TOKEN: '@refresh_token',
  USER: '@user',
  THEME: '@theme',
} as const;

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
} as const;

export const PLACE_CATEGORIES = [
  { id: 'beach', label: 'Bãi biển', icon: '🏖️' },
  { id: 'resort', label: 'Resort', icon: '🏨' },
  { id: 'restaurant', label: 'Nhà hàng', icon: '🍜' },
  { id: 'activity', label: 'Hoạt động', icon: '🤿' },
  { id: 'nature', label: 'Thiên nhiên', icon: '🌿' },
  { id: 'nightlife', label: 'Nightlife', icon: '🌙' },
] as const;
