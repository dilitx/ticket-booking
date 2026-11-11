<script setup lang="ts">
import { computed } from 'vue';
import { useFavoritesStore } from '../stores/favoritesStore';
import { Heart } from 'lucide-vue-next';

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

const props = defineProps<{
	event: Event;
}>();

const favoritesStore = useFavoritesStore();

const isFavorite = computed(() => favoritesStore.isFavorite(props.event.id));

const handleToggleFavorite = (e: MouseEvent) => {
	e.preventDefault();
	e.stopPropagation();
	if (isFavorite.value) {
		favoritesStore.removeFavorite(props.event.id);
	} else {
		favoritesStore.addFavorite(props.event);
	}
};

const formatDate = (dateStr: string) => {
	return new Date(dateStr).toLocaleDateString('ru-RU', {
		day: 'numeric',
		month: 'long',
		hour: '2-digit',
		minute: '2-digit',
	});
};
</script>

<template>
	<router-link :to="`/event/${event.id}`" class="event-card">
		<div class="image-wrapper">
			<img
				v-if="event.imageUrl"
				:src="event.imageUrl"
				:alt="event.title"
				class="event-image"
			/>
			<div v-else class="event-image-placeholder">🎭</div>
			<button @click="handleToggleFavorite" class="favorite-btn">
				<Heart
					:size="20"
					:fill="isFavorite ? '#DB7F8E' : 'none'"
					:color="isFavorite ? '#DB7F8E' : '#9DA3A4'"
				/>
			</button>
		</div>
		<div class="card-content">
			<h3 class="event-title">{{ event.title }}</h3>
			<p class="event-date">📅 {{ formatDate(event.date) }}</p>
			<p class="event-venue">📍 {{ event.venue }}</p>
			<p class="event-price">от {{ event.basePrice }} ₽</p>
		</div>
	</router-link>
</template>

<style scoped>
.event-card {
	text-decoration: none;
	color: inherit;
	position: relative;
	display: block;
	background-color: white;
	border-radius: 12px;
	overflow: hidden;
	box-shadow: 0 4px 12px rgba(96, 77, 83, 0.1);
	transition: transform 0.2s;
}

.event-card:hover {
	transform: translateY(-4px);
}

.image-wrapper {
	position: relative;
}

.event-image {
	width: 100%;
	height: 200px;
	object-fit: cover;
}

.event-image-placeholder {
	width: 100%;
	height: 200px;
	background: linear-gradient(135deg, #FFDBDA 0%, #D5C5C8 100%);
	display: flex;
	align-items: center;
	justify-content: center;
	font-size: 60px;
}

.favorite-btn {
	position: absolute;
	top: 10px;
	right: 10px;
	background-color: white;
	border: none;
	border-radius: 50%;
	width: 36px;
	height: 36px;
	cursor: pointer;
	display: flex;
	align-items: center;
	justify-content: center;
	box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
}

.card-content {
	padding: 15px;
}

.event-title {
	margin: 0 0 10px 0;
	font-size: 18px;
	color: #604D53;
}

.event-date,
.event-venue {
	color: #9DA3A4;
	margin: 5px 0;
	font-size: 14px;
}

.event-price {
	font-size: 20px;
	font-weight: bold;
	color: #DB7F8E;
	margin: 10px 0 0 0;
}
</style>