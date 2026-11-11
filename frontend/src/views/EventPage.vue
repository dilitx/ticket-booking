<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { useEventsStore } from '../stores/eventsStore';
import SeatMap from '../components/SeatMap.vue';

const route = useRoute();
const eventsStore = useEventsStore();
const event = ref<any>(null);
const loading = ref(true);

const eventId = computed(() => Number(route.params.id));

onMounted(async () => {
	loading.value = true;
	const found = await eventsStore.getEventById(eventId.value);
	event.value = found;
	loading.value = false;
});

const formatDate = (dateStr: string) => {
	return new Date(dateStr).toLocaleDateString('ru-RU', {
		day: 'numeric',
		month: 'long',
		year: 'numeric',
		hour: '2-digit',
		minute: '2-digit',
	});
};
</script>

<template>
	<div class="page">
		<router-link to="/" class="back-link">← Назад к мероприятиям</router-link>

		<div v-if="loading" class="loading">
			<p>Загрузка мероприятия...</p>
		</div>

		<div v-else-if="!event" class="not-found">
			<h2>Мероприятие не найдено</h2>
			<router-link to="/">← Вернуться к списку</router-link>
		</div>

		<template v-else>
			<div class="event-header">
				<img
					v-if="event.imageUrl"
					:src="event.imageUrl"
					:alt="event.title"
					class="event-image"
				/>
				<div v-else class="event-image-placeholder">🎭</div>
				<div class="event-info">
					<h1 class="event-title">{{ event.title }}</h1>
					<p class="event-date">📅 {{ formatDate(event.date) }}</p>
					<p class="event-venue">📍 {{ event.venue }}</p>
					<p v-if="event.description" class="event-description">{{ event.description }}</p>
					<p class="event-price">от {{ event.basePrice }} ₽</p>
				</div>
			</div>

			<h2 class="section-title">Выберите места</h2>
			<SeatMap
				:event-id="event.id"
				:event-title="event.title"
				:base-price="event.basePrice"
			/>
		</template>
	</div>
</template>

<style scoped>
.page {
	padding: 40px 20px;
	max-width: 1200px;
	margin: 0 auto;
}

.back-link {
	color: #DB7F8E;
	margin-bottom: 20px;
	display: inline-block;
	font-size: 16px;
	text-decoration: none;
}

.loading {
	text-align: center;
	padding: 60px 20px;
	color: #9DA3A4;
}

.event-header {
	display: flex;
	gap: 30px;
	margin-bottom: 40px;
	flex-wrap: wrap;
}

.event-image {
	width: 400px;
	height: 300px;
	object-fit: cover;
	border-radius: 12px;
	box-shadow: 0 4px 12px rgba(96, 77, 83, 0.15);
}

.event-image-placeholder {
	width: 400px;
	height: 300px;
	background: linear-gradient(135deg, #FFDBDA 0%, #D5C5C8 100%);
	border-radius: 12px;
	display: flex;
	align-items: center;
	justify-content: center;
	font-size: 100px;
}

.event-info {
	flex: 1;
	min-width: 300px;
}

.event-title {
	margin: 0 0 15px 0;
	color: #604D53;
	font-size: 32px;
}

.event-date,
.event-venue {
	color: #9DA3A4;
	font-size: 16px;
	margin-bottom: 10px;
}

.event-description {
	font-size: 16px;
	margin-bottom: 10px;
	color: #604D53;
	line-height: 1.6;
}

.event-price {
	font-size: 28px;
	font-weight: bold;
	color: #DB7F8E;
}

.section-title {
	margin-bottom: 20px;
	color: #604D53;
	font-size: 28px;
}

.not-found {
	padding: 40px;
	text-align: center;
}

.not-found h2 {
	color: #604D53;
}

.not-found a {
	color: #DB7F8E;
	font-size: 18px;
	text-decoration: none;
}

@media (max-width: 768px) {
	.page {
		padding: 20px 15px;
	}

	.event-image,
	.event-image-placeholder {
		width: 100%;
		height: 250px;
	}

	.event-title {
		font-size: 24px;
	}

	.event-price {
		font-size: 24px;
	}

	.section-title {
		font-size: 22px;
	}
}
</style>