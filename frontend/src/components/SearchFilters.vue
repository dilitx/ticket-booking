<script setup lang="ts">
import { defineProps, defineEmits } from 'vue';

const props = defineProps<{
	searchQuery: string;
	categoryFilter: string;
	priceRange: [number, number];
}>();

const emit = defineEmits<{
	'search-change': [value: string];
	'category-change': [value: string];
	'price-change': [value: [number, number]];
}>();

const handleReset = () => {
	emit('search-change', '');
	emit('category-change', 'all');
	emit('price-change', [0, 10000]);
};
</script>

<template>
	<div class="filters-container">
		<div class="search-wrapper">
			<input
				type="text"
				placeholder="🔍 Поиск мероприятий по названию..."
				:value="searchQuery"
				@input="emit('search-change', ($event.target as HTMLInputElement).value)"
				class="search-input"
			/>
		</div>

		<div class="filters-grid">
			<div class="filter-item">
				<label class="filter-label">Категория</label>
				<select
					:value="categoryFilter"
					@change="emit('category-change', ($event.target as HTMLSelectElement).value)"
					class="filter-select"
				>
					<option value="all">Все категории</option>
					<option value="concert">Концерты</option>
					<option value="theater">Театр</option>
					<option value="standup">Стендап</option>
					<option value="jazz">Джаз</option>
					<option value="festival">Фестивали</option>
				</select>
			</div>

			<div class="filter-item">
				<label class="filter-label">Цена от (₽)</label>
				<input
					type="number"
					:value="priceRange[0]"
					@input="emit('price-change', [Number(($event.target as HTMLInputElement).value), priceRange[1]])"
					min="0"
					class="filter-input"
				/>
			</div>

			<div class="filter-item">
				<label class="filter-label">Цена до (₽)</label>
				<input
					type="number"
					:value="priceRange[1]"
					@input="emit('price-change', [priceRange[0], Number(($event.target as HTMLInputElement).value)])"
					min="0"
					class="filter-input"
				/>
			</div>

			<div class="filter-item">
				<button @click="handleReset" class="reset-btn">
					Сбросить фильтры
				</button>
			</div>
		</div>
	</div>
</template>

<style scoped>
.filters-container {
	background-color: white;
	padding: 25px;
	border-radius: 12px;
	box-shadow: 0 4px 12px rgba(96, 77, 83, 0.1);
	margin-bottom: 30px;
}

.search-wrapper {
	margin-bottom: 20px;
}

.search-input {
	width: 100%;
	padding: 12px 15px;
	border: 1px solid #D5C5C8;
	border-radius: 8px;
	font-size: 16px;
	box-sizing: border-box;
	outline: none;
}

.filters-grid {
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
	gap: 15px;
	align-items: end;
}

.filter-item {
	display: flex;
	flex-direction: column;
}

.filter-label {
	display: block;
	margin-bottom: 8px;
	font-weight: bold;
	color: #604D53;
	font-size: 14px;
}

.filter-select,
.filter-input {
	width: 100%;
	padding: 12px;
	border: 1px solid #D5C5C8;
	border-radius: 8px;
	font-size: 15px;
	background-color: white;
	color: #604D53;
	box-sizing: border-box;
	outline: none;
	height: 46px;
}

.filter-select {
	cursor: pointer;
	appearance: none;
	background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23604D53' d='M6 8L1 3h10z'/%3E%3C/svg%3E");
	background-repeat: no-repeat;
	background-position: right 12px center;
	padding-right: 35px;
}

.reset-btn {
	width: 100%;
	height: 46px;
	padding: 0 20px;
	background-color: #DB7F8E;
	color: white;
	border: none;
	border-radius: 8px;
	font-size: 15px;
	font-weight: bold;
	cursor: pointer;
}
</style>