import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { apiClient } from '../api/client';

interface User {
	id: number;
	email: string;
	role: string;
	nameFirst: string;
	nameLast: string;
}

export const useAuthStore = defineStore('auth', () => {
	const user = ref<User | null>(null);
	const token = ref<string | null>(localStorage.getItem('token'));
	const loading = ref(false);
	const error = ref<string | null>(null);

	const isLoggedIn = computed(() => !!user.value && !!token.value);
	const isOrganizer = computed(() => user.value?.role === 'organizer');

	const initAuth = () => {
		const savedUser = localStorage.getItem('user');
		const savedToken = localStorage.getItem('token');
		if (savedUser && savedToken) {
			try {
				user.value = JSON.parse(savedUser);
				token.value = savedToken;
			} catch {
				logout();
			}
		}
	};

	const login = async (email: string, password: string): Promise<boolean> => {
		loading.value = true;
		error.value = null;
		try {
			const response = await apiClient.post('/auth/login', { email, password });
			const { access_token, user: userData } = response.data;
			token.value = access_token;
			user.value = userData;
			localStorage.setItem('token', access_token);
			localStorage.setItem('user', JSON.stringify(userData));
			return true;
		} catch (err: any) {
			error.value = err.response?.data?.message || 'Ошибка входа';
			return false;
		} finally {
			loading.value = false;
		}
	};

	const register = async (email: string, password: string, nameFirst: string, nameLast: string, role: string = 'user'): Promise<boolean> => {
		loading.value = true;
		error.value = null;
		try {
			const response = await apiClient.post('/auth/register', {
				email,
				password,
				nameFirst,
				nameLast,
				role,
			});
			const { access_token, user: userData } = response.data;
			token.value = access_token;
			user.value = userData;
			localStorage.setItem('token', access_token);
			localStorage.setItem('user', JSON.stringify(userData));
			return true;
		} catch (err: any) {
			error.value = err.response?.data?.message?.[0] || err.response?.data?.message || 'Ошибка регистрации';
			return false;
		} finally {
			loading.value = false;
		}
	};

	const logout = () => {
		user.value = null;
		token.value = null;
		localStorage.removeItem('token');
		localStorage.removeItem('user');
	};

	return {
		user,
		token,
		loading,
		error,
		isLoggedIn,
		isOrganizer,
		initAuth,
		login,
		register,
		logout,
	};
});