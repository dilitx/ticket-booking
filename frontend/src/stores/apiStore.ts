import { defineStore } from 'pinia';
import { ref } from 'vue';
import { apiClient } from '../api/client';
import type { Event, Order } from '../types';

export const useApiStore = defineStore('api', () => {
	const events = ref<Event[]>([]);
	const orders = ref<Order[]>([]);
	const loading = ref(false);
	const error = ref<string | null>(null);

	const fetchEvents = async () => {
		loading.value = true;
		error.value = null;
		try {
			const response = await apiClient.get('/events/');
			events.value = response.data;
		} catch (err: any) {
			error.value = err.message || 'Ошибка при загрузке мероприятий';
		} finally {
			loading.value = false;
		}
	};

	const fetchOrders = async () => {
		loading.value = true;
		error.value = null;
		try {
			const response = await apiClient.get('/bookings/me');
			orders.value = response.data;
		} catch (err: any) {
			error.value = err.message || 'Ошибка при загрузке заказов';
		} finally {
			loading.value = false;
		}
	};

	const createBooking = async (eventId: number, seatsCount: number = 1) => {
		loading.value = true;
		error.value = null;
		try {
			const response = await apiClient.post(`/bookings/events/${eventId}`, { seatsCount });
			return response.data;
		} catch (err: any) {
			error.value = err.response?.data?.message || 'Ошибка при бронировании';
			throw err;
		} finally {
			loading.value = false;
		}
	};

	return {
		events,
		orders,
		loading,
		error,
		fetchEvents,
		fetchOrders,
		createBooking,
	};
});