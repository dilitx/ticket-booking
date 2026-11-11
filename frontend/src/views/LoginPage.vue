<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/authStore';
import { useToastStore } from '../stores/toastStore';

const router = useRouter();
const authStore = useAuthStore();
const toastStore = useToastStore();

const isLogin = ref(true);
const formData = ref({
	email: '',
	password: '',
	nameFirst: '',
	nameLast: '',
	role: 'user',
});
const sending = ref(false);

const handleSubmit = async (e: Event) => {
	e.preventDefault();
	sending.value = true;

	let success: boolean;

	if (isLogin.value) {
		success = await authStore.login(formData.value.email, formData.value.password);
	} else {
		success = await authStore.register(
			formData.value.email,
			formData.value.password,
			formData.value.nameFirst,
			formData.value.nameLast,
			formData.value.role,
		);
	}

	if (success) {
		toastStore.showToast(isLogin.value ? 'Вход выполнен!' : 'Регистрация успешна!', 'success');
		router.push('/');
	} else {
		toastStore.showToast(authStore.error || 'Ошибка', 'error');
	}

	sending.value = false;
};
</script>

<template>
	<div class="page">
		<div class="form-container">
			<h1 class="form-title">{{ isLogin ? 'Вход в аккаунт' : 'Регистрация' }}</h1>

			<div v-if="isLogin" class="test-account">
				<strong>Тестовые аккаунты:</strong><br />
				Пользователь: test@test.com / 123456<br />
				Организатор: organizer@test.com / 123456
			</div>

			<form @submit="handleSubmit">
				<template v-if="!isLogin">
					<div class="form-group">
						<label class="form-label">Имя *</label>
						<input
							type="text"
							required
							v-model="formData.nameFirst"
							class="form-input"
						/>
					</div>

					<div class="form-group">
						<label class="form-label">Фамилия *</label>
						<input
							type="text"
							required
							v-model="formData.nameLast"
							class="form-input"
						/>
					</div>

					<div class="form-group">
						<label class="form-label">Роль</label>
						<select v-model="formData.role" class="form-input">
							<option value="user">Пользователь</option>
							<option value="organizer">Организатор</option>
						</select>
					</div>
				</template>

				<div class="form-group">
					<label class="form-label">Email *</label>
					<input
						type="email"
						required
						v-model="formData.email"
						class="form-input"
					/>
				</div>

				<div class="form-group">
					<label class="form-label">Пароль * (минимум 6 символов)</label>
					<input
						type="password"
						required
						minlength="6"
						v-model="formData.password"
						class="form-input"
					/>
				</div>

				<button type="submit" :disabled="sending" class="submit-btn">
					{{ sending ? 'Загрузка...' : (isLogin ? 'Войти' : 'Зарегистрироваться') }}
				</button>
			</form>

			<p class="switch-text">
				{{ isLogin ? 'Нет аккаунта?' : 'Уже есть аккаунт?' }}
				<button @click="isLogin = !isLogin" class="switch-btn">
					{{ isLogin ? 'Зарегистрироваться' : 'Войти' }}
				</button>
			</p>
		</div>
	</div>
</template>

<style scoped>
.page {
	padding: 60px 20px;
	max-width: 450px;
	margin: 0 auto;
}

.form-container {
	background-color: white;
	padding: 35px;
	border-radius: 12px;
	box-shadow: 0 4px 12px rgba(96, 77, 83, 0.1);
}

.form-title {
	margin-bottom: 25px;
	text-align: center;
	color: #604D53;
	font-size: 28px;
}

.test-account {
	background-color: #FFDBDA;
	color: #604D53;
	padding: 12px;
	border-radius: 6px;
	margin-bottom: 20px;
	font-size: 14px;
	border: 1px solid #D5C5C8;
	line-height: 1.6;
}

.form-group {
	margin-bottom: 18px;
}

.form-label {
	display: block;
	margin-bottom: 6px;
	font-weight: bold;
	color: #604D53;
}

.form-input {
	width: 100%;
	padding: 12px;
	border: 1px solid #D5C5C8;
	border-radius: 6px;
	font-size: 16px;
	box-sizing: border-box;
	outline: none;
}

.submit-btn {
	width: 100%;
	background-color: #DB7F8E;
	color: white;
	border: none;
	padding: 14px;
	border-radius: 8px;
	font-size: 16px;
	font-weight: bold;
	cursor: pointer;
	margin-bottom: 15px;
}

.submit-btn:disabled {
	background-color: #D5C5C8;
	cursor: not-allowed;
}

.switch-text {
	text-align: center;
	color: #9DA3A4;
}

.switch-btn {
	background: none;
	border: none;
	color: #DB7F8E;
	cursor: pointer;
	font-size: 16px;
	font-weight: bold;
}
</style>