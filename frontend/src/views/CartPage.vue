<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useCartStore } from '../stores/cartStore';
import { Ticket } from 'lucide-vue-next';

const router = useRouter();
const cartStore = useCartStore();


const sending = ref(false);

const handleCheckout = () => {
	if (cartStore.items.length === 0) return;
	router.push('/checkout');
};

</script>

<template>
	<div class="page">
		<h1 class="page-title">Ваша корзина</h1>

		<div v-if="cartStore.items.length === 0" class="empty-state">
			<Ticket :size="80" color="#D5C5C8" :stroke-width="1" />
			<h2 class="empty-title">Корзина пуста</h2>
			<p class="empty-text">Выберите билеты на мероприятии</p>
			<router-link to="/" class="back-link">← Перейти к мероприятиям</router-link>
		</div>

		<template v-else>
			<div v-for="(item, index) in cartStore.items" :key="index" class="cart-item">
				<div class="item-info">
					<h3 class="item-title">{{ item.eventTitle }}</h3>
					<p class="item-details">📍 Ряд {{ item.rowNumber }}, Место {{ item.seatNumber }}</p>
					<p class="item-price">{{ item.price }} ₽</p>
				</div>
				<button @click="cartStore.removeItem(item.seatId)" class="remove-btn">
					Удалить
				</button>
			</div>

			<div class="cart-summary">
				<div>
					<p class="summary-count">Всего билетов: <strong>{{ cartStore.items.length }}</strong></p>
					<p class="summary-price">Итого: {{ cartStore.totalPrice }} ₽</p>
				</div>
				<div class="summary-buttons">
					<button @click="cartStore.clearCart" class="clear-btn">Очистить</button>
					<button
						@click="handleCheckout"
						:disabled="sending"
						class="checkout-btn"
					>
						{{ sending ? 'Бронирование...' : 'Забронировать' }}
					</button>
				</div>
			</div>
		</template>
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

.empty-state {
	text-align: center;
	padding: 60px 20px;
}

.empty-title {
	color: #604D53;
	margin: 20px 0;
}

.empty-text {
	color: #9DA3A4;
	margin: 20px 0;
	font-size: 18px;
}

.back-link {
	color: #DB7F8E;
	font-size: 18px;
	text-decoration: none;
	font-weight: bold;
}

.cart-item {
	background-color: white;
	padding: 20px;
	border-radius: 12px;
	margin-bottom: 15px;
	box-shadow: 0 4px 12px rgba(96, 77, 83, 0.1);
	display: flex;
	justify-content: space-between;
	align-items: center;
	flex-wrap: wrap;
	gap: 15px;
}

.item-info {
	flex: 1;
	min-width: 250px;
}

.item-title {
	margin: 0 0 8px 0;
	color: #604D53;
}

.item-details {
	margin: 0 0 5px 0;
	color: #9DA3A4;
	font-size: 14px;
}

.item-price {
	margin: 8px 0 0 0;
	font-size: 20px;
	font-weight: bold;
	color: #DB7F8E;
}

.remove-btn {
	background-color: #FFDBDA;
	color: #DB7F8E;
	border: 1px solid #DB7F8E;
	padding: 8px 16px;
	border-radius: 6px;
	cursor: pointer;
	font-size: 14px;
	font-weight: bold;
}

.cart-summary {
	background-color: white;
	padding: 25px;
	border-radius: 12px;
	box-shadow: 0 4px 12px rgba(96, 77, 83, 0.1);
	display: flex;
	justify-content: space-between;
	align-items: center;
	margin-top: 20px;
	flex-wrap: wrap;
	gap: 15px;
}

.summary-count {
	margin: 0;
	font-size: 16px;
	color: #9DA3A4;
}

.summary-price {
	margin: 5px 0 0 0;
	font-size: 28px;
	font-weight: bold;
	color: #DB7F8E;
}

.summary-buttons {
	display: flex;
	gap: 10px;
}

.clear-btn {
	background-color: #D5C5C8;
	color: #604D53;
	border: none;
	padding: 12px 24px;
	border-radius: 8px;
	cursor: pointer;
	font-size: 16px;
	font-weight: bold;
}

.checkout-btn {
	background-color: #DB7F8E;
	color: white;
	border: none;
	padding: 12px 30px;
	border-radius: 8px;
	cursor: pointer;
	font-size: 16px;
	font-weight: bold;
}

.checkout-btn:disabled {
	background-color: #D5C5C8;
	cursor: not-allowed;
}

@media (max-width: 768px) {
	.page {
		padding: 20px 15px;
	}

	.cart-item {
		flex-direction: column;
		align-items: flex-start;
	}

	.cart-summary {
		flex-direction: column;
		align-items: flex-start;
	}

	.summary-buttons {
		width: 100%;
	}

	.clear-btn,
	.checkout-btn {
		flex: 1;
	}
}
</style>