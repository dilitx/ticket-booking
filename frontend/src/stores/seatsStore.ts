import { defineStore } from 'pinia';
import { ref } from 'vue';
import { apiClient } from '../api/client';

interface Seat {
	id: number;
	eventId: number;
	rowNumber: number;
	seatNumber: number;
	category: 'parter' | 'balcony' | 'vip';
	price: number;
	status: 'available' | 'reserved' | 'sold';
	isBlocked: boolean;
	blockType: 'column' | 'gap' | null;
}

export const useSeatsStore = defineStore('seats', () => {
	const seats = ref<Seat[]>([]);
	const loading = ref(false);
	const error = ref<string | null>(null);

	const fetchSeats = async (eventId: number) => {
		loading.value = true;
		error.value = null;
		try {
			const response = await apiClient.get(`/seats/events/${eventId}`);
			seats.value = response.data;
		} catch (err: any) {
			error.value = err.response?.data?.message || 'Ошибка загрузки мест';
			seats.value = [];
		} finally {
			loading.value = false;
		}
	};

	const refreshSeats = async (eventId: number) => {
		await fetchSeats(eventId);
	};

	return {
		seats,
		loading,
		error,
		fetchSeats,
		refreshSeats,
	};
});