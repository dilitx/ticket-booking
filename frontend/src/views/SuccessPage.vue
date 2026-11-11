<script setup lang="ts">
import { CheckCircle, Mail, Check } from 'lucide-vue-next';
</script>

<template>
	<div class="page">
		<CheckCircle :size="100" color="#DB7F8E" :stroke-width="1.5" />
		<h1 class="success-title">Заказ успешно оформлен!</h1>
		<p class="success-text">Билеты отправлены на вашу электронную почту.</p>
		
		<div class="info-block">
			<p class="info-title">
				<Mail :size="22" color="#DB7F8E" />
				Что дальше?
			</p>
			<ul class="info-list">
				<li><Check :size="18" color="#DB7F8E" /> Проверьте почту (включая папку "Спам")</li>
				<li><Check :size="18" color="#DB7F8E" /> Скачайте PDF-билет с QR-кодом</li>
				<li><Check :size="18" color="#DB7F8E" /> Покажите QR-код на входе</li>
				<li><Check :size="18" color="#DB7F8E" /> Приятного просмотра!</li>
			</ul>
		</div>
		
		<router-link to="/" class="back-btn">Вернуться к мероприятиям</router-link>
	</div>
</template>

<style scoped>
.page {
	padding: 60px 20px;
	max-width: 600px;
	margin: 0 auto;
	text-align: center;
}

.success-title {
	margin-bottom: 20px;
	color: #DB7F8E;
	font-size: 36px;
}

.success-text {
	font-size: 18px;
	color: #9DA3A4;
	margin-bottom: 25px;
	line-height: 1.6;
}

.info-block {
	background-color: #FFDBDA;
	border: 1px solid #DB7F8E;
	padding: 25px;
	border-radius: 12px;
	margin-bottom: 30px;
	text-align: left;
}

.info-title {
	margin: 0 0 15px 0;
	font-weight: bold;
	color: #604D53;
	font-size: 18px;
	display: flex;
	align-items: center;
	gap: 10px;
}

.info-list {
	margin: 0;
	padding-left: 0;
	list-style: none;
	color: #604D53;
	line-height: 2;
}

.info-list li {
	display: flex;
	align-items: center;
	gap: 10px;
}

.back-btn {
	display: inline-block;
	background-color: #DB7F8E;
	color: white;
	padding: 14px 35px;
	border-radius: 8px;
	text-decoration: none;
	font-size: 16px;
	font-weight: bold;
}
</style>