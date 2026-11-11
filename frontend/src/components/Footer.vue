<script setup lang="ts">
import { Mail, Phone, MapPin, Globe, MessageCircle, Send, Camera } from 'lucide-vue-next';
</script>

<template>
	<footer class="footer">
		<div class="footer-content">
			<div class="footer-column">
				<h3 class="footer-title">🎟️ TicketBooking</h3>
				<p class="footer-text">
					Ваш надёжный сервис бронирования билетов на лучшие мероприятия города.
				</p>
			</div>

			<div class="footer-column">
				<h4 class="footer-subtitle">Навигация</h4>
				<ul class="footer-list">
					<li><router-link to="/" class="footer-link">Мероприятия</router-link></li>
					<li><router-link to="/favorites" class="footer-link">Избранное</router-link></li>
					<li><router-link to="/about" class="footer-link">О нас</router-link></li>
					<li><router-link to="/contacts" class="footer-link">Контакты</router-link></li>
				</ul>
			</div>

			<div class="footer-column">
				<h4 class="footer-subtitle">Помощь</h4>
				<ul class="footer-list">
					<li><router-link to="/" class="footer-link">Частые вопросы</router-link></li>
					<li><router-link to="/" class="footer-link">Возврат билетов</router-link></li>
					<li><router-link to="/" class="footer-link">Политика конфиденциальности</router-link></li>
				</ul>
			</div>

			<div class="footer-column">
				<h4 class="footer-subtitle">Контакты</h4>
				<p class="footer-contact">
					<Mail :size="14" />
					support@ticketbooking.ru
				</p>
				<p class="footer-contact">
					<Phone :size="14" />
					+7 (800) 555-35-35
				</p>
				<p class="footer-contact">
					<MapPin :size="14" />
					Москва, ул. Театральная, 1
				</p>
				<div class="social-icons">
					<Globe :size="22" color="#D5C5C8" />
					<Camera :size="22" color="#D5C5C8" />
					<Send :size="22" color="#D5C5C8" />
					<MessageCircle :size="22" color="#D5C5C8" />
				</div>
			</div>
		</div>

		<div class="footer-bottom">
			<p>© 2026 TicketBooking. Все права защищены.</p>
		</div>
	</footer>
</template>

<style scoped>
.footer {
	background-color: #604D53;
	color: white;
	padding: 40px 20px 20px;
	margin-top: 60px;
}

.footer-content {
	max-width: 1200px;
	margin: 0 auto;
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
	gap: 30px;
	margin-bottom: 30px;
}

.footer-title {
	margin-bottom: 15px;
	font-size: 20px;
	display: flex;
	align-items: center;
	gap: 10px;
}

.footer-text {
	color: #D5C5C8;
	font-size: 14px;
	line-height: 1.6;
}

.footer-subtitle {
	margin-bottom: 15px;
	font-size: 16px;
}

.footer-list {
	list-style: none;
	padding: 0;
	margin: 0;
}

.footer-list li {
	margin-bottom: 8px;
}

.footer-link {
	color: #D5C5C8;
	text-decoration: none;
	font-size: 14px;
}

.footer-link:hover {
	color: white;
}

.footer-contact {
	color: #D5C5C8;
	font-size: 14px;
	margin-bottom: 8px;
	display: flex;
	align-items: center;
	gap: 8px;
}

.social-icons {
	display: flex;
	gap: 12px;
	margin-top: 15px;
}

.footer-bottom {
	border-top: 1px solid #9DA3A4;
	padding-top: 20px;
	text-align: center;
	color: #D5C5C8;
	font-size: 14px;
}
</style>