import { defineStore } from 'pinia';
import { ref } from 'vue';
import { apiClient } from '../api/client';

interface Event {
	id: number;
	title: string;
	description: string | null;
	date: string;
	venue: string;
	imageUrl: string | null;
	totalSeats: number;
	basePrice: number;
	category: string;
	organizerId: number;
	status: string;
}

export const useEventsStore = defineStore('events', () => {
	const events = ref<Event[]>([]);
	const loading = ref(false);
	const error = ref<string | null>(null);

	const fetchEvents = async () => {
		loading.value = true;
		error.value = null;
		try {
			const response = await apiClient.get('/events/');
			events.value = response.data;
		} catch (err: any) {
			error.value = err.response?.data?.message || 'Ошибка загрузки мероприятий';
		} finally {
			loading.value = false;
		}
	};

	const getEventById = async (id: number): Promise<Event | null> => {
		try {
			const response = await apiClient.get(`/events/${id}`);
			return response.data;
		} catch {
			return null;
		}
	};

	const createEvent = async (eventData: Partial<Event>): Promise<Event | null> => {
		try {
			const response = await apiClient.post('/events/', eventData);
			await fetchEvents();
			return response.data;
		} catch (err: any) {
			error.value = err.response?.data?.message || 'Ошибка создания';
			return null;
		}
	};

	return {
		events,
		loading,
		error,
		fetchEvents,
		getEventById,
		createEvent,
	};
});