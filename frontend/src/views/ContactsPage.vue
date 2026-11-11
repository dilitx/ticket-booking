<script setup lang="ts">
import { ref } from 'vue';
import { useToastStore } from '../stores/toastStore';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-vue-next';
import { formatPhone } from '../utils/phoneFormatter';

const toastStore = useToastStore();

const formData = ref({
	name: '',
	email: '',
	phone: '',
	message: ''
});

const handleSubmit = (e: Event) => {
	e.preventDefault();
	toastStore.showToast('Сообщение отправлено! Мы ответим вам в ближайшее время.', 'success');
	formData.value = { name: '', email: '', phone: '', message: '' };
};
</script>

<template>
	<div class="page">
		<h1 class="page-title">Контакты</h1>

		<div class="contacts-grid">
			<div class="contact-card">
				<h2 class="card-title">Свяжитесь с нами</h2>
				<div class="contact-item">
					<p class="contact-label"><Mail :size="14" /> Email</p>
					<p class="contact-value">support@ticketbooking.ru</p>
				</div>
				<div class="contact-item">
					<p class="contact-label"><Phone :size="14" /> Телефон</p>
					<p class="contact-value">+7 (800) 555-35-35</p>
				</div>
				<div class="contact-item">
					<p class="contact-label"><MapPin :size="14" /> Адрес</p>
					<p class="contact-value">Москва, ул. Театральная, 1</p>
				</div>
				<div class="contact-item">
					<p class="contact-label"><Clock :size="14" /> Режим работы</p>
					<p class="contact-value">Пн-Вс: 10:00 - 22:00</p>
				</div>
			</div>

			<div class="contact-card">
				<h2 class="card-title">Напишите нам</h2>
				<form @submit="handleSubmit">
					<div class="form-group">
						<label class="form-label">Ваше имя</label>
						<input type="text" required v-model="formData.name" class="form-input" />
					</div>
					<div class="form-group">
						<label class="form-label">Email</label>
						<input type="email" required v-model="formData.email" class="form-input" />
					</div>
					<div class="form-group">
						<label class="form-label">Телефон</label>
						<input
							type="tel"
							:value="formData.phone"
							@input="formData.phone = formatPhone(($event.target as HTMLInputElement).value)"
							placeholder="+7 (___) ___-__-__"
							maxlength="18"
							class="form-input"
						/>
					</div>
					<div class="form-group">
						<label class="form-label">Сообщение</label>
						<textarea
							required
							v-model="formData.message"
							rows="4"
							class="form-textarea"
						/>
					</div>
					<button type="submit" class="submit-btn">
						<Send :size="18" />
						Отправить
					</button>
				</form>
			</div>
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

.contacts-grid {
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
	gap: 25px;
}

.contact-card {
	background-color: white;
	padding: 30px;
	border-radius: 12px;
	box-shadow: 0 4px 12px rgba(96, 77, 83, 0.1);
}

.card-title {
	color: #604D53;
	margin-bottom: 20px;
}

.contact-item {
	margin-bottom: 15px;
}

.contact-label {
	color: #9DA3A4;
	font-size: 14px;
	margin-bottom: 5px;
	display: flex;
	align-items: center;
	gap: 8px;
}

.contact-value {
	color: #604D53;
	font-weight: bold;
}

.form-group {
	margin-bottom: 15px;
}

.form-label {
	display: block;
	margin-bottom: 5px;
	font-weight: bold;
	color: #604D53;
}

.form-input,
.form-textarea {
	width: 100%;
	padding: 10px;
	border: 1px solid #D5C5C8;
	border-radius: 6px;
	font-size: 14px;
	box-sizing: border-box;
	outline: none;
	font-family: inherit;
}

.form-textarea {
	resize: vertical;
}

.submit-btn {
	width: 100%;
	background-color: #DB7F8E;
	color: white;
	border: none;
	padding: 12px;
	border-radius: 8px;
	font-size: 16px;
	font-weight: bold;
	cursor: pointer;
	display: flex;
	align-items: center;
	justify-content: center;
	gap: 8px;
}

@media (max-width: 768px) {
	.page {
		padding: 20px 15px;
	}
	
	.page-title {
		font-size: 28px;
	}
	
	.contacts-grid {
		grid-template-columns: 1fr;
	}
}
</style>