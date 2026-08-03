<template>
	<div
		style="
			width: 100%;
			height: 100%;
			background:
				radial-gradient(circle at 90% 10%, #a78bfa33 0%, transparent 45%),
				#0a0a0b;
			color: #fafafa;
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;
		"
	>
		<h1
			style="
				margin: 0;
				font-size: 88px;
				font-weight: 800;
				letter-spacing: -0.04em;
				text-align: center;
			"
		>
			{{ title }}
		</h1>
	</div>
</template>

<script setup lang="ts">
interface Props {
	title?: string;
}

withDefaults(defineProps<Props>(), {
	title: "Projects",
});
</script>
