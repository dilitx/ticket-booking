<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useEventsStore } from '../stores/eventsStore';
import EventCard from '../components/EventCard.vue';
import SearchFilters from '../components/SearchFilters.vue';

const eventsStore = useEventsStore();
const searchQuery = ref('');
const categoryFilter = ref('all');
const priceRange = ref<[number, number]>([0, 100000]);

onMounted(() => {
	eventsStore.fetchEvents();
});

const filteredEvents = computed(() => {
	return eventsStore.events.filter(event => {
		const matchesSearch = event.title.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
			(event.description?.toLowerCase().includes(searchQuery.value.toLowerCase()) ?? false);
		const matchesCategory = categoryFilter.value === 'all' || event.category === categoryFilter.value;
		const matchesPrice = event.basePrice >= priceRange.value[0] && event.basePrice <= priceRange.value[1];
		return matchesSearch && matchesCategory && matchesPrice;
	});
});
</script>

<template>
	<div class="page">
		<h1 class="page-title">✨ Ближайшие мероприятия</h1>

		<div v-if="eventsStore.loading" class="loading">
			<p>Загрузка мероприятий...</p>
		</div>

		<div v-else-if="eventsStore.error" class="error">
			<p>{{ eventsStore.error }}</p>
			<button @click="eventsStore.fetchEvents" class="retry-btn">Повторить</button>
		</div>

		<template v-else>
			<SearchFilters
				:search-query="searchQuery"
				:category-filter="categoryFilter"
				:price-range="priceRange"
				@search-change="searchQuery = $event"
				@category-change="categoryFilter = $event"
				@price-change="priceRange = $event"
			/>

			<div v-if="filteredEvents.length === 0" class="empty-state">
				<p class="empty-icon">🔍</p>
				<h3 class="empty-title">Ничего не найдено</h3>
				<p class="empty-text">Попробуйте изменить параметры поиска</p>
			</div>

			<template v-else>
				<p class="results-count">Найдено мероприятий: {{ filteredEvents.length }}</p>
				<div class="events-grid">
					<EventCard
						v-for="event in filteredEvents"
						:key="event.id"
						:event="event"
					/>
				</div>
			</template>
		</template>
	</div>
</template>

<style scoped>
.page {
	padding: 40px 20px;
	max-width: 1200px;
	margin: 0 auto;
}

.page-title {
	margin-bottom: 30px;
	color: #604D53;
	font-size: 36px;
	text-align: center;
}

.loading,
.error {
	text-align: center;
	padding: 60px 20px;
	color: #9DA3A4;
	font-size: 18px;
}

.error {
	color: #DB7F8E;
}

.retry-btn {
	margin-top: 20px;
	background-color: #DB7F8E;
	color: white;
	border: none;
	padding: 12px 30px;
	border-radius: 8px;
	font-size: 16px;
	font-weight: bold;
	cursor: pointer;
}

.empty-state {
	background-color: white;
	padding: 50px;
	border-radius: 12px;
	text-align: center;
	box-shadow: 0 4px 12px rgba(96, 77, 83, 0.1);
}

.empty-icon {
	font-size: 60px;
	margin-bottom: 20px;
}

.empty-title {
	color: #604D53;
	margin-bottom: 10px;
}

.empty-text {
	color: #9DA3A4;
}

.results-count {
	color: #9DA3A4;
	margin-bottom: 20px;
	font-size: 14px;
}

.events-grid {
	display: grid;
	grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
	gap: 25px;
}

@media (max-width: 768px) {
	.page {
		padding: 20px 15px;
	}

	.page-title {
		font-size: 28px;
	}

	.events-grid {
		grid-template-columns: 1fr;
	}
}
</style>