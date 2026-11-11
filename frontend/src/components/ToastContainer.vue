<script setup lang="ts">
import { useToastStore } from '../stores/toastStore';
import Toast from './Toast.vue';

const toastStore = useToastStore();
</script>

<template>
	<Toast
		v-for="toast in toastStore.toasts"
		:key="toast.id"
		:message="toast.message"
		:type="toast.type"
		:on-close="() => toastStore.removeToast(toast.id)"
	/>
</template>