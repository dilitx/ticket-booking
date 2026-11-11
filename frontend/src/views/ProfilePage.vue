<script setup lang="ts">
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/authStore';
import { useToastStore } from '../stores/toastStore';
import { User, Mail, LogOut, Lock } from 'lucide-vue-next';

const router = useRouter();
const authStore = useAuthStore();
const toastStore = useToastStore();

const handleLogout = () => {
	authStore.logout();
	toastStore.showToast('Вы вышли из аккаунта', 'info');
	router.push('/');
};
</script>

<template>
	<div v-if="!authStore.isLoggedIn" class="login-prompt">
		<Lock :size="60" color="#D5C5C8" :stroke-width="1" />
		<h2>Войдите в аккаунт, чтобы увидеть профиль</h2>
		<router-link to="/login" class="login-link">Войти</router-link>
	</div>

	<div v-else class="page">
		<h1 class="page-title">
			<User :size="40" color="#DB7F8E" />
			Мой профиль
		</h1>

		<div class="profile-card">
			<div class="profile-row">
				<span class="profile-label">
					<User :size="16" />
					Имя:
				</span>
				<span class="profile-value">{{ authStore.user?.nameFirst }} {{ authStore.user?.nameLast }}</span>
			</div>
			<div class="profile-row">
				<span class="profile-label">
					<Mail :size="16" />
					Email:
				</span>
				<span class="profile-value">{{ authStore.user?.email }}</span>
			</div>
			<div class="profile-row">
				<span class="profile-label">Роль:</span>
				<span
					class="profile-value role-badge"
					:class="authStore.user?.role"
				>
					{{ authStore.user?.role === 'organizer' ? 'Организатор' : 'Пользователь' }}
				</span>
			</div>
		</div>

		<div class="profile-actions">
			<router-link to="/orders" class="action-link">
				Мои заказы
			</router-link>
			<router-link to="/favorites" class="action-link">
				Избранное
			</router-link>
		</div>

		<button @click="handleLogout" class="logout-btn">
			<LogOut :size="20" />
			Выйти из аккаунта
		</button>
	</div>
</template>

<style scoped>
.page {
	padding: 40px 20px;
	max-width: 600px;
	margin: 0 auto;
}

.page-title {
	margin-bottom: 30px;
	color: #604D53;
	font-size: 32px;
	text-align: center;
	display: flex;
	align-items: center;
	justify-content: center;
	gap: 15px;
}

.login-prompt {
	padding: 60px 20px;
	text-align: center;
}

.login-prompt h2 {
	color: #604D53;
	margin: 20px 0;
}

.login-link {
	color: #DB7F8E;
	font-size: 18px;
	text-decoration: none;
	font-weight: bold;
}

.profile-card {
	background-color: white;
	padding: 30px;
	border-radius: 12px;
	box-shadow: 0 4px 12px rgba(96, 77, 83, 0.1);
	margin-bottom: 20px;
}

.profile-row {
	display: flex;
	justify-content: space-between;
	align-items: center;
	padding: 15px 0;
	border-bottom: 1px solid #D5C5C8;
}

.profile-row:last-child {
	border-bottom: none;
}

.profile-label {
	display: flex;
	align-items: center;
	gap: 8px;
	color: #9DA3A4;
	font-size: 14px;
}

.profile-value {
	color: #604D53;
	font-weight: bold;
	font-size: 16px;
}

.role-badge {
	padding: 4px 12px;
	border-radius: 12px;
	font-size: 14px;
}

.role-badge.organizer {
	background-color: #FFDBDA;
	color: #DB7F8E;
}

.role-badge.user {
	background-color: #F5E6E8;
	color: #604D53;
}

.profile-actions {
	display: flex;
	gap: 15px;
	margin-bottom: 20px;
}

.action-link {
	flex: 1;
	text-align: center;
	background-color: white;
	padding: 15px;
	border-radius: 12px;
	text-decoration: none;
	color: #DB7F8E;
	font-weight: bold;
	box-shadow: 0 4px 12px rgba(96, 77, 83, 0.1);
}

.logout-btn {
	width: 100%;
	background-color: #FFDBDA;
	color: #DB7F8E;
	border: 2px solid #DB7F8E;
	padding: 16px;
	border-radius: 12px;
	font-size: 16px;
	font-weight: bold;
	cursor: pointer;
	display: flex;
	align-items: center;
	justify-content: center;
	gap: 10px;
}

@media (max-width: 768px) {
	.page {
		padding: 20px 15px;
	}

	.page-title {
		font-size: 24px;
	}

	.profile-actions {
		flex-direction: column;
	}
}
</style>