import dayjs from 'dayjs';
import 'dayjs/locale/vi';
import relativeTime from 'dayjs/plugin/relativeTime';

dayjs.extend(relativeTime);
dayjs.locale('vi');

export const formatDate = (date: string | Date, format = 'DD/MM/YYYY') =>
  dayjs(date).format(format);

export const formatRelativeTime = (date: string | Date) =>
  dayjs(date).fromNow();

export const formatCurrency = (amount: number, currency = 'VND') => {
  if (currency === 'VND') {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(amount);
  }
  return `$${amount.toLocaleString()}`;
};

export const truncateText = (text: string, maxLength: number) => {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength)}...`;
};

export const generateStars = (rating: number) => {
  return Array.from({ length: 5 }, (_, i) => (i < Math.floor(rating) ? '★' : '☆')).join('');
};
