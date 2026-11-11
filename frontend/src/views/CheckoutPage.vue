<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useCartStore } from '../stores/cartStore';
import { useBookingsStore } from '../stores/bookingsStore';
import { useAuthStore } from '../stores/authStore';
import { useToastStore } from '../stores/toastStore';
import { Mail, Phone} from 'lucide-vue-next';

const router = useRouter();
const cartStore = useCartStore();
const bookingsStore = useBookingsStore();
const authStore = useAuthStore();
const toastStore = useToastStore();

const sending = ref(false);

const formData = ref({
	name: authStore.user?.nameFirst && authStore.user?.nameLast
		? `${authStore.user.nameFirst} ${authStore.user.nameLast}`
		: '',
	email: authStore.user?.email || '',
	phone: '',
});

const formErrors = ref({
	name: '',
	email: '',
	phone: '',
});

// Форматирование телефона
const formatPhone = (value: string): string => {
	const digits = value.replace(/\D/g, '');

	if (!digits) return '';

	let cleanedDigits = digits;
	if (digits.startsWith('8') || digits.startsWith('7')) {
		cleanedDigits = digits.slice(1);
	}

	const limitedDigits = cleanedDigits.slice(0, 10);

	let formatted = '+7';
	
	if (limitedDigits.length > 0) {
		formatted += ` (${limitedDigits.slice(0, 3)}`;
	}
	
	if (limitedDigits.length >= 3) {
		formatted += `) ${limitedDigits.slice(3, 6)}`;
	}
	
	if (limitedDigits.length >= 6) {
		formatted += `-${limitedDigits.slice(6, 8)}`;
	}
	
	if (limitedDigits.length >= 8) {
		formatted += `-${limitedDigits.slice(8, 10)}`;
	}

	return formatted;
};

const handlePhoneInput = (event: Event) => {
	const input = event.target as HTMLInputElement;
	const rawValue = input.value;
	formData.value.phone = formatPhone(rawValue);
};

onMounted(() => {
	if (!authStore.isLoggedIn) {
		router.push('/login');
	}
	if (cartStore.items.length === 0) {
		router.push('/');
	}
});

const totalPrice = computed(() => cartStore.totalPrice);

const validateForm = (): boolean => {
	let isValid = true;
	formErrors.value = { name: '', email: '', phone: '' };

	if (!formData.value.name.trim()) {
		formErrors.value.name = 'Введите ФИО';
		isValid = false;
	}

	if (!formData.value.email.trim()) {
		formErrors.value.email = 'Введите email';
		isValid = false;
	} else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.value.email)) {
		formErrors.value.email = 'Некорректный email';
		isValid = false;
	}

	if (!formData.value.phone.trim()) {
		formErrors.value.phone = 'Введите телефон';
		isValid = false;
	} else {
		// Считаем только цифры для проверки длины
		const phoneDigits = formData.value.phone.replace(/\D/g, '');
		if (phoneDigits.length < 11) {
			formErrors.value.phone = 'Телефон должен содержать 11 цифр';
			isValid = false;
		}
	}

	return isValid;
};

const handleCheckout = async () => {
	if (!validateForm()) return;

	sending.value = true;
	let successCount = 0;
	let errorCount = 0;

	for (const item of cartStore.items) {
		const result = await bookingsStore.createBooking(item.eventId, item.seatId);
		if (result) {
			successCount++;
		} else {
			errorCount++;
		}
	}

	if (successCount > 0) {
		toastStore.showToast(
			`Успешно забронировано: ${successCount}. Билеты отправлены на ${formData.value.email}`,
			'success',
		);
		cartStore.clearCart();
		router.push('/orders');
	}

	if (errorCount > 0) {
		toastStore.showToast(`Ошибок при бронировании: ${errorCount}. ${bookingsStore.error || ''}`, 'error');
	}

	sending.value = false;
};
</script>

<template>
	<div class="page">
		<h1 class="page-title">Оформление бронирования</h1>

		<div class="checkout-container">
			<!-- Левая колонка: форма -->
			<div class="form-section">
				<h2 class="section-title">Контактные данные</h2>

				<form @submit.prevent="handleCheckout" class="checkout-form">
					<div class="form-group">
						<label class="form-label">Имя и фамилия *</label>
						<input
							v-model="formData.name"
							type="text"
							class="form-input"
							:class="{ error: formErrors.name }"
							:aria-invalid="!!formErrors.name"
							placeholder="Иванов Иван Иванович"
						/>
						<span v-if="formErrors.name" class="error-text" role="alert">
							{{ formErrors.name }}
						</span>
					</div>

					<div class="form-group">
						<label class="form-label">Email *</label>
						<input
							v-model="formData.email"
							type="email"
							class="form-input"
							:class="{ error: formErrors.email }"
							:aria-invalid="!!formErrors.email"
							placeholder="example@mail.com"
						/>
						<span v-if="formErrors.email" class="error-text" role="alert">
							{{ formErrors.email }}
						</span>
					</div>

					<div class="form-group">
						<label class="form-label">Телефон *</label>
						<input
							:value="formData.phone"
							@input="handlePhoneInput"
							type="tel"
							class="form-input"
							:class="{ error: formErrors.phone }"
							:aria-invalid="!!formErrors.phone"
							placeholder="+7 (999) 123-45-67"
						/>
						<span v-if="formErrors.phone" class="error-text" role="alert">
							{{ formErrors.phone }}
						</span>
					</div>

					<div class="form-info">
						<p>
							<Mail :size="16" color="#DB7F8E" />
							Билеты будут отправлены на указанный email
						</p>
						<p>
							<Phone :size="16" color="#DB7F8E" />
							SMS с подтверждением придёт на телефон
						</p>
					</div>

					<button
						type="submit"
						:disabled="sending"
						class="submit-btn"
					>
						{{ sending ? 'Оформление...' : `Подтвердить бронирование — ${totalPrice} ₽` }}
					</button>
				</form>
			</div>

			<!-- Правая колонка: сводка заказа -->
			<div class="summary-section">
				<h2 class="section-title">Ваш заказ</h2>

				<div class="order-items">
					<div
						v-for="(item, index) in cartStore.items"
						:key="index"
						class="order-item"
					>
						<div class="item-info">
							<p class="item-title">{{ item.eventTitle }}</p>
							<p class="item-details">
								Ряд {{ item.rowNumber }}, Место {{ item.seatNumber }}
							</p>
						</div>
						<p class="item-price">{{ item.price }} ₽</p>
					</div>
				</div>

				<div class="order-total">
					<span>Итого:</span>
					<span class="total-price">{{ totalPrice }} ₽</span>
				</div>

				<button @click="router.push('/cart')" class="back-btn">
					← Вернуться в корзину
				</button>
			</div>
		</div>
	</div>
</template>

<style scoped>
.page {
	padding: 40px 20px;
	max-width: 1000px;
	margin: 0 auto;
}

.page-title {
	margin-bottom: 30px;
	color: #604D53;
	font-size: 32px;
	text-align: center;
}

.checkout-container {
	display: grid;
	grid-template-columns: 1fr 1fr;
	gap: 30px;
}

.section-title {
	margin-bottom: 20px;
	color: #604D53;
	font-size: 22px;
}

.form-section,
.summary-section {
	background-color: white;
	padding: 30px;
	border-radius: 12px;
	box-shadow: 0 4px 12px rgba(96, 77, 83, 0.1);
}

.checkout-form {
	display: flex;
	flex-direction: column;
	gap: 20px;
}

.form-group {
	display: flex;
	flex-direction: column;
	gap: 6px;
}

.form-label {
	font-weight: bold;
	color: #604D53;
	font-size: 14px;
}

.form-input {
	padding: 12px;
	border: 1px solid #D5C5C8;
	border-radius: 8px;
	font-size: 16px;
	outline: none;
	transition: border-color 0.2s;
}

.form-input:focus {
	border-color: #DB7F8E;
}

.form-input.error {
	border-color: #DB7F8E;
	background-color: #FFF5F5;
}

.error-text {
	color: #DB7F8E;
	font-size: 13px;
}

.form-info {
	background-color: #FFF5F7;
	padding: 15px;
	border-radius: 8px;
	border-left: 3px solid #DB7F8E;
}

.form-info p {
	margin: 8px 0;
	color: #604D53;
	font-size: 14px;
	display: flex;
	align-items: center;
	gap: 8px;
}

.submit-btn {
	background-color: #DB7F8E;
	color: white;
	border: none;
	padding: 16px;
	border-radius: 8px;
	font-size: 18px;
	font-weight: bold;
	cursor: pointer;
	transition: background-color 0.2s;
}

.submit-btn:hover:not(:disabled) {
	background-color: #C96B7A;
}

.submit-btn:disabled {
	background-color: #D5C5C8;
	cursor: not-allowed;
}

.order-items {
	display: flex;
	flex-direction: column;
	gap: 12px;
	margin-bottom: 20px;
}

.order-item {
	display: flex;
	justify-content: space-between;
	align-items: center;
	padding: 12px;
	background-color: #FFF9FA;
	border-radius: 8px;
	border: 1px solid #F5E6E8;
}

.item-info {
	flex: 1;
}

.item-title {
	margin: 0 0 4px 0;
	font-weight: bold;
	color: #604D53;
	font-size: 15px;
}

.item-details {
	margin: 0;
	color: #9DA3A4;
	font-size: 13px;
}

.item-price {
	font-weight: bold;
	color: #DB7F8E;
	font-size: 16px;
}

.order-total {
	display: flex;
	justify-content: space-between;
	align-items: center;
	padding-top: 15px;
	border-top: 2px solid #D5C5C8;
	margin-bottom: 20px;
	font-size: 18px;
	color: #604D53;
}

.total-price {
	font-size: 24px;
	font-weight: bold;
	color: #DB7F8E;
}

.back-btn {
	width: 100%;
	background-color: transparent;
	color: #DB7F8E;
	border: 1px solid #DB7F8E;
	padding: 12px;
	border-radius: 8px;
	font-size: 16px;
	cursor: pointer;
	transition: all 0.2s;
}

.back-btn:hover {
	background-color: #DB7F8E;
	color: white;
}

@media (max-width: 768px) {
	.page {
		padding: 20px 15px;
	}

	.checkout-container {
		grid-template-columns: 1fr;
	}

	.page-title {
		font-size: 24px;
	}
}
</style>