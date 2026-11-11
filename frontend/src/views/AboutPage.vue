<script setup lang="ts">
import { Ticket, Star } from 'lucide-vue-next';
</script>

<template>
	<div class="page">
		<h1 class="page-title">О нас</h1>

		<div class="info-card">
			<h2 class="card-title">
				<Ticket :size="24" color="#DB7F8E" />
				Наша миссия
			</h2>
			<p class="card-text">
				TicketBooking — это современный сервис бронирования билетов,
				который делает посещение мероприятий простым и приятным.
				Мы работаем с лучшими площадками города и предлагаем широкий
				выбор событий: от концертов и спектаклей до фестивалей и стендап-шоу.
			</p>
		</div>

		<div class="info-card">
			<h2 class="card-title">
				<Star :size="24" color="#DB7F8E" />
				Почему выбирают нас
			</h2>
			<ul class="features-list">
				<li>Более 10 000 довольных клиентов</li>
				<li>Партнёрство с 50+ площадками</li>
				<li>Моментальное получение билетов на email</li>
				<li>Удобный возврат в случае отмены</li>
				<li>Программа лояльности со скидками</li>
				<li>Круглосуточная поддержка</li>
			</ul>
		</div>

		<div class="info-card cta-card">
			<h2 class="card-title">Присоединяйтесь к нам!</h2>
			<p class="cta-text">Выберите мероприятие и получите незабываемые впечатления</p>
			<router-link to="/" class="cta-btn">К мероприятиям</router-link>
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
	font-size: 36px;
	text-align: center;
}

.info-card {
	background-color: white;
	padding: 30px;
	border-radius: 12px;
	box-shadow: 0 4px 12px rgba(96, 77, 83, 0.1);
	margin-bottom: 20px;
}

.card-title {
	color: #604D53;
	margin-bottom: 15px;
	display: flex;
	align-items: center;
	gap: 10px;
}

.card-text {
	color: #604D53;
	line-height: 1.8;
	font-size: 16px;
}

.features-list {
	color: #604D53;
	line-height: 2;
	padding-left: 20px;
}

.cta-card {
	text-align: center;
}

.cta-text {
	color: #9DA3A4;
	margin-bottom: 20px;
}

.cta-btn {
	display: inline-block;
	background-color: #DB7F8E;
	color: white;
	padding: 14px 35px;
	border-radius: 8px;
	text-decoration: none;
	font-weight: bold;
}

@media (max-width: 768px) {
	.page {
		padding: 20px 15px;
	}
	
	.page-title {
		font-size: 28px;
	}
}
</style>