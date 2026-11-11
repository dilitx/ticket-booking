<script setup lang="ts">
import { onMounted } from 'vue';
import { CheckCircle, XCircle, Info, X } from 'lucide-vue-next';

const props = defineProps<{
	message: string;
	type: 'success' | 'error' | 'info';
	onClose: () => void;
}>();

onMounted(() => {
	setTimeout(() => {
		props.onClose();
	}, 3000);
});

const config = {
	success: { bg: '#FFDBDA', border: '#DB7F8E', text: '#604D53', Icon: CheckCircle },
	error: { bg: '#FEE2E2', border: '#DC2626', text: '#991B1B', Icon: XCircle },
	info: { bg: '#FFF5E6', border: '#F5C542', text: '#92400E', Icon: Info }
};

const { bg, border, text, Icon } = config[props.type];
</script>

<template>
	<div class="toast" :style="{ backgroundColor: bg, borderColor: border, color: text }">
		<Icon :size="24" :color="text" />
		<p class="toast-message">{{ message }}</p>
		<button @click="onClose" class="toast-close">
			<X :size="20" />
		</button>
	</div>
</template>

<style scoped>
.toast {
	position: fixed;
	top: 90px;
	right: 20px;
	border: 2px solid;
	padding: 15px 20px;
	border-radius: 10px;
	box-shadow: 0 4px 12px rgba(96, 77, 83, 0.2);
	display: flex;
	align-items: center;
	gap: 12px;
	z-index: 1000;
	min-width: 280px;
	max-width: 400px;
	animation: slideIn 0.3s ease-out;
}

@keyframes slideIn {
	from {
		transform: translateX(100%);
		opacity: 0;
	}
	to {
		transform: translateX(0);
		opacity: 1;
	}
}

.toast-message {
	margin: 0;
	flex: 1;
	font-size: 15px;
}

.toast-close {
	background: none;
	border: none;
	cursor: pointer;
	padding: 0 5px;
	display: flex;
}
</style>