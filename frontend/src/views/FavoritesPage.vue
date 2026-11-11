<script setup lang="ts">
import { useFavoritesStore } from '../stores/favoritesStore';
import { useRouter } from 'vue-router';
import { Heart, HeartCrack } from 'lucide-vue-next';

const router = useRouter();
const favoritesStore = useFavoritesStore();

const handleCardClick = (eventId: number) => {
	router.push(`/event/${eventId}`);
};

const handleRemove = (event: Event, e: MouseEvent) => {
	e.stopPropagation();
	favoritesStore.removeFavorite(event.id);
};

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
</script>

<template>
	<div class="page">
		<h1 class="page-title">
			<Heart :size="40" color="#DB7F8E" fill="#DB7F8E" />
			Избранное
		</h1>

		<div v-if="favoritesStore.items.length === 0" class="empty-state">
			<HeartCrack :size="80" color="#D5C5C8" :stroke-width="1" />
			<h3 class="empty-title">Список избранного пуст</h3>
			<p class="empty-text">Добавляйте интересные мероприятия, нажимая на сердечко</p>
			<router-link to="/" class="events-link">К мероприятиям</router-link>
		</div>

		<div v-else class="favorites-list">
			<div
				v-for="event in favoritesStore.items"
				:key="event.id"
				class="favorite-card"
				@click="handleCardClick(event.id)"
			>
				<div class="card-image-wrapper">
					<img
						v-if="event.imageUrl"
						:src="event.imageUrl"
						:alt="event.title"
						class="card-image"
					/>
					<div v-else class="card-image-placeholder">🎭</div>
				</div>
				<div class="card-content">
					<h3 class="card-title">{{ event.title }}</h3>
					<p class="card-venue">📍 {{ event.venue }}</p>
					<p class="card-date">📅 {{ new Date(event.date).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }) }}</p>
					<p class="card-price">от {{ event.basePrice }} ₽</p>
				</div>
				<button
					@click="handleRemove(event, $event)"
					class="remove-btn"
					title="Удалить из избранного"
				>
					Удалить
				</button>
			</div>
		</div>
	</div>
</template>

<style scoped>
.page {
	padding: 40px 20px;
	max-width: 900px;
	margin: 0 auto;
}

.page-title {
	margin-bottom: 30px;
	color: #604D53;
	font-size: 36px;
	text-align: center;
	display: flex;
	align-items: center;
	justify-content: center;
	gap: 15px;
}

.empty-state {
	background-color: white;
	padding: 50px 40px;
	border-radius: 12px;
	text-align: center;
	box-shadow: 0 4px 12px rgba(96, 77, 83, 0.1);
}

.empty-title {
	margin-bottom: 10px;
	color: #604D53;
	font-size: 24px;
}

.empty-text {
	color: #9DA3A4;
	margin-bottom: 25px;
	font-size: 16px;
}

.events-link {
	display: inline-block;
	background-color: #DB7F8E;
	color: white;
	padding: 12px 30px;
	border-radius: 8px;
	text-decoration: none;
	font-weight: bold;
}

.favorites-list {
	display: flex;
	flex-direction: column;
	gap: 20px;
}

.favorite-card {
	background-color: white;
	border-radius: 12px;
	box-shadow: 0 4px 12px rgba(96, 77, 83, 0.1);
	display: flex;
	align-items: center;
	gap: 20px;
	padding: 15px;
	cursor: pointer;
	transition: transform 0.2s, box-shadow 0.2s;
}

.favorite-card:hover {
	transform: translateY(-2px);
	box-shadow: 0 6px 16px rgba(96, 77, 83, 0.15);
}

.card-image-wrapper {
	flex-shrink: 0;
	width: 120px;
	height: 120px;
	border-radius: 8px;
	overflow: hidden;
}

.card-image {
	width: 100%;
	height: 100%;
	object-fit: cover;
}

.card-image-placeholder {
	width: 100%;
	height: 100%;
	background: linear-gradient(135deg, #FFDBDA 0%, #D5C5C8 100%);
	display: flex;
	align-items: center;
	justify-content: center;
	font-size: 40px;
}

.card-content {
	flex: 1;
	min-width: 0;
}

.card-title {
	margin: 0 0 8px 0;
	color: #604D53;
	font-size: 18px;
}

.card-venue,
.card-date {
	margin: 4px 0;
	color: #9DA3A4;
	font-size: 14px;
}

.card-price {
	margin: 8px 0 0 0;
	font-size: 18px;
	font-weight: bold;
	color: #DB7F8E;
}

.remove-btn {
	flex-shrink: 0;
	background-color: #FFDBDA;
	color: #DB7F8E;
	border: 1px solid #DB7F8E;
	padding: 8px 16px;
	border-radius: 6px;
	cursor: pointer;
	font-weight: bold;
	font-size: 14px;
}

.remove-btn:hover {
	background-color: #DB7F8E;
	color: white;
}

@media (max-width: 768px) {
	.page {
		padding: 20px 15px;
	}

	.page-title {
		font-size: 28px;
	}

	.favorite-card {
		flex-direction: column;
		align-items: flex-start;
	}

	.card-image-wrapper {
		width: 100%;
		height: 180px;
	}

	.remove-btn {
		width: 100%;
	}
}
</style>