import { z } from 'zod';

export const bookingSchema = z.object({
  checkIn: z.string().min(1, 'Vui lòng chọn ngày nhận phòng'),
  checkOut: z.string().min(1, 'Vui lòng chọn ngày trả phòng'),
  guests: z.number().min(1, 'Ít nhất 1 khách').max(20, 'Tối đa 20 khách'),
  note: z.string().optional(),
});

export type BookingFormValues = z.infer<typeof bookingSchema>;
