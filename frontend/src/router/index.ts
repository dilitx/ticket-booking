import { createRouter, createWebHistory } from 'vue-router';
import HomePage from '../views/HomePage.vue';
import EventPage from '../views/EventPage.vue';
import CartPage from '../views/CartPage.vue';
import CheckoutPage from '../views/CheckoutPage.vue';
import OrdersPage from '../views/OrdersPage.vue';
import LoginPage from '../views/LoginPage.vue';
import ProfilePage from '../views/ProfilePage.vue';
import FavoritesPage from '../views/FavoritesPage.vue';

const routes = [
	{ path: '/', component: HomePage },
	{ path: '/event/:id', component: EventPage },
	{ path: '/cart', component: CartPage },
	{ path: '/checkout', component: CheckoutPage },
	{ path: '/orders', component: OrdersPage },
	{ path: '/login', component: LoginPage },
	{ path: '/profile', component: ProfilePage },
	{ path: '/favorites', component: FavoritesPage },
];

const router = createRouter({
	history: createWebHistory(),
	routes,
});

export default router;