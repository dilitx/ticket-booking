<script setup lang="ts">
import Header from './components/Header.vue';
import Footer from './components/Footer.vue';
import ToastContainer from './components/ToastContainer.vue';
</script>

<template>
	<Header />
	<ToastContainer />
	<main class="main-content">
		<router-view />
	</main>
	<Footer />
</template>

<style scoped>
.main-content {
	flex: 1;
}
</style>