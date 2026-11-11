import { defineStore } from 'pinia';
import { ref } from 'vue';
import { apiClient } from '../api/client';

interface Booking {
	id: number;
	userId: number;
	eventId: number;
	seatsCount: number;
	totalPrice: number;
	status: string;
	createdAt: string;
	event?: any;
}

export const useBookingsStore = defineStore('bookings', () => {
	const bookings = ref<Booking[]>([]);
	const loading = ref(false);
	const error = ref<string | null>(null);

	const fetchMyBookings = async () => {
		loading.value = true;
		error.value = null;
		try {
			const response = await apiClient.get('/bookings/me');
			bookings.value = response.data;
		} catch (err: any) {
			error.value = err.response?.data?.message || 'Ошибка загрузки заказов';
		} finally {
			loading.value = false;
		}
	};

	const createBooking = async (eventId: number, seatId: number): Promise<Booking | null> => {
		loading.value = true;
		error.value = null;
		try {
			const response = await apiClient.post(`/bookings/events/${eventId}`, { seatId });
			return response.data;
		} catch (err: any) {
			error.value = err.response?.data?.message || 'Ошибка бронирования';
			return null;
		} finally {
			loading.value = false;
		}
	};

	const cancelBooking = async (eventId: number): Promise<boolean> => {
		loading.value = true;
		error.value = null;
		try {
			await apiClient.delete(`/bookings/events/${eventId}`);
			await fetchMyBookings();
			return true;
		} catch (err: any) {
			error.value = err.response?.data?.message || 'Ошибка отмены';
			return false;
		} finally {
			loading.value = false;
		}
	};

	return {
		bookings,
		loading,
		error,
		fetchMyBookings,
		createBooking,
		cancelBooking,
	};
});