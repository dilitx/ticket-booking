<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useAuthStore } from '../stores/authStore';
import { useBookingsStore } from '../stores/bookingsStore';
import { useToastStore } from '../stores/toastStore';
import { Mail, RotateCcw, Package } from 'lucide-vue-next';

const authStore = useAuthStore();
const bookingsStore = useBookingsStore();
const toastStore = useToastStore();
const cancellingId = ref<number | null>(null);

onMounted(() => {
	if (authStore.isLoggedIn) {
		bookingsStore.fetchMyBookings();
	}
});

const handleCancel = async (eventId: number) => {
	if (!confirm('Вы уверены, что хотите оформить возврат?')) return;

	cancellingId.value = eventId;
	const success = await bookingsStore.cancelBooking(eventId);

	if (success) {
		toastStore.showToast('Возврат оформлен', 'success');
	} else {
		toastStore.showToast(bookingsStore.error || 'Ошибка возврата', 'error');
	}

	cancellingId.value = null;
};

const handleDownloadTicket = (booking: any) => {
	const email = authStore.user?.email || 'ваш email';
	const title = booking.event?.title || 'билет';
	toastStore.showToast(`Билет на "${title}" отправлен на ${email}`, 'success');
};

const formatDate = (dateStr: string) => {
	return new Date(dateStr).toLocaleDateString('ru-RU', {
		day: 'numeric',
		month: 'long',
		hour: '2-digit',
		minute: '2-digit',
	});
};

const getStatusText = (status: string) => {
	if (status === 'active') return 'Активен';
	if (status === 'cancelled') return 'Отменён';
	return status;
};

const getStatusStyle = (status: string) => {
	if (status === 'active') return { backgroundColor: '#FFDBDA', color: '#DB7F8E' };
	if (status === 'cancelled') return { backgroundColor: '#FEE2E2', color: '#DC2626' };
	return { backgroundColor: '#FFF5E6', color: '#92400E' };
};
</script>

<template>
	<div class="page">
		<h1 class="page-title">Мои заказы</h1>

		<div v-if="!authStore.isLoggedIn" class="login-prompt">
			<Package :size="60" color="#D5C5C8" :stroke-width="1" />
			<h2>Войдите в аккаунт, чтобы увидеть заказы</h2>
			<router-link to="/login" class="login-link">Войти</router-link>
		</div>

		<div v-else-if="bookingsStore.loading" class="loading">
			<p>Загрузка заказов...</p>
		</div>

		<div v-else-if="bookingsStore.bookings.length === 0" class="empty-state">
			<Package :size="60" color="#D5C5C8" :stroke-width="1" />
			<h3>У вас пока нет заказов</h3>
			<p>Выберите мероприятие и забронируйте билеты</p>
			<router-link to="/" class="events-link">К мероприятиям</router-link>
		</div>

		<div v-else class="orders-list">
			<div v-for="booking in bookingsStore.bookings" :key="booking.id" class="order-card">
				<div class="order-header">
					<div>
						<p class="order-id">Заказ №{{ booking.id }}</p>
						<p class="order-date">{{ formatDate(booking.createdAt) }}</p>
					</div>
					<div class="order-status">
						<span class="status-badge" :style="getStatusStyle(booking.status)">
							{{ getStatusText(booking.status) }}
						</span>
						<p class="order-total">{{ booking.totalPrice }} ₽</p>
					</div>
				</div>

				<div v-if="booking.event" class="order-item">
					<p class="item-title">{{ booking.event.title }}</p>
					<p class="item-details">📍 {{ booking.event.venue }}</p>
				</div>

				<div v-if="booking.status === 'active'" class="order-actions">
					<button @click="handleDownloadTicket(booking)" class="action-btn primary">
						<Mail :size="16" />
						Получить билет на email
					</button>
					<button
						@click="handleCancel(booking.eventId)"
						:disabled="cancellingId === booking.id"
						class="action-btn secondary"
					>
						<RotateCcw :size="16" />
						{{ cancellingId === booking.id ? 'Отмена...' : 'Оформить возврат' }}
					</button>
				</div>
			</div>
		</div>
	</div>
</template>

<style scoped>
.page {
	padding: 40px 20px;
	max-width: 800px;
	margin: 0 auto;
}

.page-title {
	margin-bottom: 30px;
	color: #604D53;
}

.login-prompt,
.empty-state,
.loading {
	text-align: center;
	padding: 40px;
	background-color: white;
	border-radius: 12px;
	box-shadow: 0 4px 12px rgba(96, 77, 83, 0.1);
}

.loading {
	color: #9DA3A4;
}

.login-prompt h2,
.empty-state h3 {
	color: #604D53;
	margin: 20px 0;
}

.empty-state p {
	color: #9DA3A4;
	margin-bottom: 20px;
}

.login-link,
.events-link {
	color: #DB7F8E;
	font-size: 18px;
	text-decoration: none;
	font-weight: bold;
}

.events-link {
	display: inline-block;
	background-color: #DB7F8E;
	color: white;
	padding: 12px 30px;
	border-radius: 8px;
}

.orders-list {
	display: flex;
	flex-direction: column;
	gap: 15px;
}

.order-card {
	background-color: white;
	padding: 25px;
	border-radius: 12px;
	box-shadow: 0 4px 12px rgba(96, 77, 83, 0.1);
}

.order-header {
	display: flex;
	justify-content: space-between;
	margin-bottom: 15px;
	padding-bottom: 15px;
	border-bottom: 1px solid #D5C5C8;
	flex-wrap: wrap;
	gap: 10px;
}

.order-id {
	margin: 0;
	color: #9DA3A4;
	font-size: 14px;
}

.order-date {
	margin: 5px 0 0 0;
	font-size: 14px;
	color: #9DA3A4;
}

.order-status {
	text-align: right;
}

.status-badge {
	padding: 6px 14px;
	border-radius: 12px;
	font-size: 14px;
	font-weight: bold;
}

.order-total {
	margin: 10px 0 0 0;
	font-size: 22px;
	font-weight: bold;
	color: #DB7F8E;
}

.order-item {
	margin-bottom: 12px;
}

.item-title {
	margin: 0 0 5px 0;
	font-weight: bold;
	color: #604D53;
}

.item-details {
	margin: 0;
	color: #9DA3A4;
	font-size: 14px;
}

.order-actions {
	display: flex;
	gap: 10px;
	margin-top: 15px;
	padding-top: 15px;
	border-top: 1px solid #D5C5C8;
	flex-wrap: wrap;
}

.action-btn {
	padding: 10px 18px;
	border-radius: 6px;
	cursor: pointer;
	font-size: 14px;
	font-weight: bold;
	display: flex;
	align-items: center;
	gap: 6px;
	border: none;
}

.action-btn.primary {
	background-color: #DB7F8E;
	color: white;
}

.action-btn.secondary {
	background-color: #FFDBDA;
	color: #DB7F8E;
	border: 1px solid #DB7F8E;
}

.action-btn:disabled {
	opacity: 0.6;
	cursor: not-allowed;
}

@media (max-width: 768px) {
	.page {
		padding: 20px 15px;
	}

	.order-actions {
		flex-direction: column;
	}

	.action-btn {
		width: 100%;
		justify-content: center;
	}
}
</style>