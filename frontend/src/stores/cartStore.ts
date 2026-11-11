import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

interface CartItem {
	eventId: number;
	eventTitle: string;
	seatId: number;
	rowNumber: number;
	seatNumber: number;
	price: number;
}

export const useCartStore = defineStore('cart', () => {
	const items = ref<CartItem[]>([]);

	const addItem = (item: CartItem) => {
		const exists = items.value.find(i => i.seatId === item.seatId);
		if (!exists) {
			items.value.push(item);
		}
	};

	const removeItem = (seatId: number) => {
		items.value = items.value.filter(i => i.seatId !== seatId);
	};

	const clearCart = () => {
		items.value = [];
	};

	const totalPrice = computed(() => {
		return items.value.reduce((sum, item) => sum + item.price, 0);
	});

	return {
		items,
		addItem,
		removeItem,
		clearCart,
		totalPrice,
	};
});