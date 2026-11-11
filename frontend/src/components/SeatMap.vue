<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue';
import { useRouter } from 'vue-router';
import { useSeatsStore } from '../stores/seatsStore';
import { useCartStore } from '../stores/cartStore';
import { useToastStore } from '../stores/toastStore';
import { useAuthStore } from '../stores/authStore';

const props = defineProps<{
	eventId: number;
	eventTitle: string;
	basePrice: number;
}>();

const router = useRouter();
const seatsStore = useSeatsStore();
const cartStore = useCartStore();
const toastStore = useToastStore();
const authStore = useAuthStore();

const selectedSeats = ref<number[]>([]);
const sending = ref(false);

onMounted(() => {
	seatsStore.fetchSeats(props.eventId);
});

watch(() => props.eventId, (newId) => {
	selectedSeats.value = [];
	seatsStore.fetchSeats(newId);
});

const rows = computed(() => {
	const rowNumbers = [...new Set(seatsStore.seats.map(s => s.rowNumber))];
	return rowNumbers.sort((a, b) => a - b);
});

// Только доступные места (без заблокированных)
const visibleSeats = computed(() => {
	return seatsStore.seats.filter(s => !s.isBlocked);
});

// Вычисляем отображаемый номер места (порядковый среди видимых в ряду)
const getDisplayNumber = (seat: any): number => {
	const seatsInRow = visibleSeats.value
		.filter(s => s.rowNumber === seat.rowNumber)
		.sort((a, b) => a.seatNumber - b.seatNumber);
	return seatsInRow.indexOf(seat) + 1;
};

const handleSeatClick = (seat: any) => {
	if (seat.status === 'sold' || seat.status === 'reserved') return;

	const idx = selectedSeats.value.indexOf(seat.id);
	if (idx > -1) {
		selectedSeats.value.splice(idx, 1);
	} else {
		selectedSeats.value.push(seat.id);
	}
};

const handleAddToCart = () => {
	if (!authStore.isLoggedIn) {
		toastStore.showToast('Войдите в аккаунт, чтобы бронировать места', 'error');
		router.push('/login');
		return;
	}

	if (selectedSeats.value.length === 0) return;
	sending.value = true;

	const promises = selectedSeats.value.map(async (seatId) => {
		const seat = seatsStore.seats.find(s => s.id === seatId);
		if (!seat) return;

		cartStore.addItem({
			eventId: props.eventId,
			eventTitle: props.eventTitle,
			seatId,
			rowNumber: seat.rowNumber,
			seatNumber: getDisplayNumber(seat),
			price: seat.price,
		});
	});

	Promise.all(promises).then(() => {
		toastStore.showToast(`Добавлено ${selectedSeats.value.length} билет(ов) в корзину`, 'success');
		selectedSeats.value = [];
		sending.value = false;
		router.push('/cart');
	});
};

const totalPrice = computed(() => {
	return selectedSeats.value.reduce((sum, seatId) => {
		const seat = seatsStore.seats.find(s => s.id === seatId);
		return sum + (seat?.price || 0);
	}, 0);
});

const getSeatClass = (seat: any) => {
	if (seat.status === 'sold') return 'sold';
	if (seat.status === 'reserved') return 'reserved';
	if (selectedSeats.value.includes(seat.id)) return 'selected';
	return seat.category;
};
</script>

<template>
	<div>
		<div v-if="seatsStore.loading" class="loading">
			<p>Загрузка мест...</p>
		</div>

		<div v-else-if="seatsStore.error" class="error">
			<p>{{ seatsStore.error }}</p>
		</div>

		<template v-else>
			<div class="seatmap-container">
				<div class="stage">С Ц Е Н А</div>

				<div v-if="visibleSeats.length === 0" class="no-seats">
					<p>Места для этого мероприятия ещё не добавлены</p>
				</div>

				<div v-else class="seats-wrapper">
					<div v-for="rowNumber in rows" :key="rowNumber" class="seat-row">
						<span class="row-label">Ряд {{ rowNumber }}</span>
						<button
							v-for="seat in visibleSeats.filter(s => s.rowNumber === rowNumber).sort((a, b) => a.seatNumber - b.seatNumber)"
							:key="seat.id"
							@click="handleSeatClick(seat)"
							:disabled="seat.status === 'sold' || seat.status === 'reserved'"
							:title="`Ряд ${seat.rowNumber}, Место ${getDisplayNumber(seat)} — ${seat.price} ₽ (${seat.category})`"
							class="seat-btn"
							:class="getSeatClass(seat)"
						>
							{{ getDisplayNumber(seat) }}
						</button>
					</div>
				</div>

				<div class="legend">
					<div class="legend-item">
						<div class="legend-color parter"></div>
						<span>Партер</span>
					</div>
					<div class="legend-item">
						<div class="legend-color balcony"></div>
						<span>Балкон</span>
					</div>
					<div class="legend-item">
						<div class="legend-color vip"></div>
						<span>VIP</span>
					</div>
					<div class="legend-item">
						<div class="legend-color sold"></div>
						<span>Продано</span>
					</div>
					<div class="legend-item">
						<div class="legend-color selected"></div>
						<span>Выбрано</span>
					</div>
				</div>
			</div>

			<div v-if="selectedSeats.length > 0" class="selection-panel">
				<div>
					<p class="selection-count">Выбрано мест: <strong>{{ selectedSeats.length }}</strong></p>
					<p class="selection-price">Итого: {{ totalPrice }} ₽</p>
				</div>
				<button
					@click="handleAddToCart"
					:disabled="sending"
					class="add-to-cart-btn"
				>
					{{ sending ? 'Добавление...' : 'Добавить в корзину' }}
				</button>
			</div>
		</template>
	</div>
</template>

<style scoped>
.loading,
.error,
.no-seats {
	text-align: center;
	padding: 40px;
	color: #9DA3A4;
	font-size: 16px;
}

.error {
	color: #DB7F8E;
}

.seatmap-container {
	background-color: white;
	padding: 30px;
	border-radius: 12px;
	box-shadow: 0 4px 12px rgba(96, 77, 83, 0.1);
	margin-bottom: 20px;
}

.stage {
	text-align: center;
	background-color: #D5C5C8;
	padding: 12px;
	margin-bottom: 30px;
	border-radius: 6px;
	font-weight: bold;
	color: #604D53;
	letter-spacing: 2px;
}

.seats-wrapper {
	display: flex;
	flex-direction: column;
	gap: 10px;
	align-items: center;
}

.seat-row {
	display: flex;
	gap: 6px;
	align-items: center;
}

.row-label {
	width: 50px;
	color: #9DA3A4;
	font-size: 14px;
}

.seat-btn {
	width: 36px;
	height: 36px;
	border: none;
	border-radius: 6px;
	cursor: pointer;
	font-weight: bold;
	font-size: 11px;
	transition: all 0.2s;
}

.seat-btn.parter {
	background-color: #FFDBDA;
	color: #604D53;
}

.seat-btn.balcony {
	background-color: #F5E6E8;
	color: #604D53;
}

.seat-btn.vip {
	background-color: #FFE4B5;
	color: #604D53;
	border: 2px solid #F5C542;
}

.seat-btn.sold,
.seat-btn.reserved {
	background-color: #D5C5C8;
	color: #604D53;
	cursor: not-allowed;
}

.seat-btn.selected {
	background-color: #DB7F8E;
	color: white;
}

.legend {
	display: flex;
	gap: 15px;
	justify-content: center;
	margin-top: 30px;
	flex-wrap: wrap;
}

.legend-item {
	display: flex;
	align-items: center;
	gap: 8px;
}

.legend-color {
	width: 20px;
	height: 20px;
	border-radius: 4px;
}

.legend-color.parter {
	background-color: #FFDBDA;
	border: 1px solid #D5C5C8;
}

.legend-color.balcony {
	background-color: #F5E6E8;
	border: 1px solid #D5C5C8;
}

.legend-color.vip {
	background-color: #FFE4B5;
	border: 2px solid #F5C542;
}

.legend-color.sold {
	background-color: #D5C5C8;
}

.legend-color.selected {
	background-color: #DB7F8E;
}

.selection-panel {
	background-color: white;
	padding: 20px;
	border-radius: 12px;
	box-shadow: 0 4px 12px rgba(96, 77, 83, 0.1);
	display: flex;
	justify-content: space-between;
	align-items: center;
	flex-wrap: wrap;
	gap: 15px;
}

.selection-count {
	margin: 0 0 5px 0;
	font-size: 16px;
	color: #604D53;
}

.selection-price {
	margin: 0;
	font-size: 24px;
	font-weight: bold;
	color: #DB7F8E;
}

.add-to-cart-btn {
	background-color: #DB7F8E;
	color: white;
	border: none;
	padding: 12px 30px;
	border-radius: 8px;
	font-size: 16px;
	font-weight: bold;
	cursor: pointer;
}

.add-to-cart-btn:disabled {
	background-color: #D5C5C8;
	cursor: not-allowed;
}
</style>