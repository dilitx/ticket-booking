<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useCartStore } from '../stores/cartStore';
import { useAuthStore } from '../stores/authStore';
import { Ticket, ShoppingCart, Heart, Package, User, LogOut, Menu, X } from 'lucide-vue-next';

const router = useRouter();
const cartStore = useCartStore();
const authStore = useAuthStore();

const isMenuOpen = ref(false);

onMounted(() => {
	authStore.initAuth();
});

const toggleMenu = () => {
	isMenuOpen.value = !isMenuOpen.value;
};

const closeMenu = () => {
	isMenuOpen.value = false;
};

const handleLogout = () => {
	authStore.logout();
	closeMenu();
	router.push('/');
};
</script>

<template>
	<header class="header">
		<div class="header-content">
			<router-link to="/" class="logo">
				<Ticket :size="28" color="#DB7F8E" />
				<span class="logo-text">TicketBooking</span>
			</router-link>

			<button @click="toggleMenu" class="menu-btn">
				<X v-if="isMenuOpen" :size="28" />
				<Menu v-else :size="28" />
			</button>

			<nav v-if="!isMenuOpen" class="desktop-nav">
				<router-link to="/" class="nav-link">
					<Package :size="18" />
					Мероприятия
				</router-link>
				<router-link to="/favorites" class="nav-link">
					<Heart :size="18" />
					Избранное
				</router-link>
				<router-link to="/cart" class="nav-link cart-link">
					<ShoppingCart :size="18" />
					Корзина
					<span v-if="cartStore.items.length > 0" class="badge">
						{{ cartStore.items.length }}
					</span>
				</router-link>

				<template v-if="authStore.isLoggedIn">
					<router-link to="/orders" class="nav-link">
						<Package :size="18" />
						Мои заказы
					</router-link>
					<router-link to="/profile" class="nav-link profile-link">
						<User :size="16" />
						{{ authStore.user?.nameFirst }}
					</router-link>
					<button @click="handleLogout" class="logout-btn">
						<LogOut :size="14" />
						Выйти
					</button>
				</template>

				<router-link v-else to="/login" class="login-btn">
					<User :size="16" />
					Войти
				</router-link>
			</nav>
		</div>

		<div v-if="isMenuOpen" class="mobile-menu">
			<router-link to="/" @click="closeMenu" class="mobile-link">
				<Package :size="20" />
				Мероприятия
			</router-link>
			<router-link to="/favorites" @click="closeMenu" class="mobile-link">
				<Heart :size="20" />
				Избранное
			</router-link>
			<router-link to="/cart" @click="closeMenu" class="mobile-link">
				<ShoppingCart :size="20" />
				Корзина
				<span v-if="cartStore.items.length > 0" class="mobile-badge">
					{{ cartStore.items.length }}
				</span>
			</router-link>

			<template v-if="authStore.isLoggedIn">
				<router-link to="/orders" @click="closeMenu" class="mobile-link">
					<Package :size="20" />
					Мои заказы
				</router-link>
				<router-link to="/profile" @click="closeMenu" class="mobile-link">
					<User :size="20" />
					{{ authStore.user?.nameFirst }}
				</router-link>
				<button @click="handleLogout" class="mobile-logout-btn">
					<LogOut :size="20" />
					Выйти
				</button>
			</template>

			<router-link v-else to="/login" @click="closeMenu" class="mobile-login-btn">
				<User :size="20" />
				Войти
			</router-link>
		</div>
	</header>
</template>

<style scoped>
.header {
	background-color: #604D53;
	color: white;
	padding: 20px 40px;
	box-shadow: 0 2px 10px rgba(96, 77, 83, 0.2);
	position: relative;
}

.header-content {
	display: flex;
	justify-content: space-between;
	align-items: center;
	max-width: 1200px;
	margin: 0 auto;
}

.logo {
	color: white;
	text-decoration: none;
	font-size: 24px;
	font-weight: bold;
	display: flex;
	align-items: center;
	gap: 10px;
}

.logo-text {
	display: inline;
}

@media (max-width: 768px) {
	.header {
		padding: 15px 20px;
	}

	.logo-text {
		display: none;
	}
}

.menu-btn {
	background: none;
	border: none;
	color: white;
	cursor: pointer;
	padding: 5px;
	display: none;
}

@media (max-width: 768px) {
	.menu-btn {
		display: block;
	}

	.desktop-nav {
		display: none;
	}
}

.desktop-nav {
	display: flex;
	gap: 25px;
	align-items: center;
}

.nav-link {
	color: white;
	text-decoration: none;
	font-size: 16px;
	display: flex;
	align-items: center;
	gap: 6px;
	position: relative;
}

.cart-link {
	position: relative;
}

.badge {
	position: absolute;
	top: -8px;
	right: -16px;
	background-color: #DB7F8E;
	color: white;
	border-radius: 50%;
	width: 18px;
	height: 18px;
	display: flex;
	align-items: center;
	justify-content: center;
	font-size: 11px;
	font-weight: bold;
}

.profile-link {
	font-size: 14px;
}

.logout-btn {
	background-color: transparent;
	color: white;
	border: 1px solid white;
	padding: 6px 12px;
	border-radius: 4px;
	cursor: pointer;
	font-size: 14px;
	display: flex;
	align-items: center;
	gap: 6px;
}

.login-btn {
	background-color: #DB7F8E;
	color: white;
	text-decoration: none;
	padding: 8px 16px;
	border-radius: 6px;
	font-size: 16px;
	font-weight: bold;
	display: flex;
	align-items: center;
	gap: 6px;
}

.mobile-menu {
	position: absolute;
	top: 100%;
	left: 0;
	right: 0;
	background-color: #604D53;
	padding: 20px;
	box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
	z-index: 100;
	display: flex;
	flex-direction: column;
	gap: 15px;
}

.mobile-link {
	color: white;
	text-decoration: none;
	font-size: 16px;
	display: flex;
	align-items: center;
	gap: 10px;
	padding: 10px;
}

.mobile-badge {
	background-color: #DB7F8E;
	color: white;
	border-radius: 50%;
	width: 24px;
	height: 24px;
	display: flex;
	align-items: center;
	justify-content: center;
	font-size: 12px;
	font-weight: bold;
	margin-left: auto;
}

.mobile-logout-btn {
	background-color: transparent;
	color: white;
	border: 1px solid white;
	padding: 10px;
	border-radius: 6px;
	cursor: pointer;
	font-size: 16px;
	display: flex;
	align-items: center;
	justify-content: center;
	gap: 10px;
}

.mobile-login-btn {
	background-color: #DB7F8E;
	color: white;
	text-decoration: none;
	padding: 10px;
	border-radius: 6px;
	font-size: 16px;
	font-weight: bold;
	display: flex;
	align-items: center;
	justify-content: center;
	gap: 10px;
}
</style>