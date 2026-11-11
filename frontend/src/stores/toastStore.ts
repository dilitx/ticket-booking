import { defineStore } from 'pinia';
import { ref } from 'vue';

interface Toast {
	id: string;
	message: string;
	type: 'success' | 'error' | 'info';
}

export const useToastStore = defineStore('toast', () => {
	const toasts = ref<Toast[]>([]);

	const showToast = (message: string, type: 'success' | 'error' | 'info') => {
		const id = Date.now().toString();
		toasts.value.push({ id, message, type });
	};

	const removeToast = (id: string) => {
		toasts.value = toasts.value.filter(t => t.id !== id);
	};

	return {
		toasts,
		showToast,
		removeToast,
	};
});