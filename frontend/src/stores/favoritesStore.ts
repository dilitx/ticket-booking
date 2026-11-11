import { defineStore } from 'pinia';
import { ref } from 'vue';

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
}

export const useFavoritesStore = defineStore('favorites', () => {
	const items = ref<Event[]>([]);

	const addFavorite = (event: Event) => {
		const exists = items.value.find(e => e.id === event.id);
		if (!exists) {
			items.value.push(event);
		}
	};

	const removeFavorite = (eventId: number) => {
		items.value = items.value.filter(e => e.id !== eventId);
	};

	const isFavorite = (eventId: number): boolean => {
		return items.value.some(e => e.id === eventId);
	};

	return {
		items,
		addFavorite,
		removeFavorite,
		isFavorite,
	};
});