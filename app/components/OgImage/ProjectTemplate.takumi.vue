<template>
	<div
		style="
			width: 100%;
			height: 100%;
			background:
				radial-gradient(circle at 15% 85%, #a78bfa33 0%, transparent 45%),
				#0a0a0b;
			color: #fafafa;
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;
			gap: 1.5rem;
			padding: 60px;
			box-sizing: border-box;
		"
	>
		<img
			v-if="computedProjectIcon"
			:src="computedProjectIcon"
			:alt="`${title} icon`"
			width="96"
			height="96"
			style="border-radius: 24px"
		>
		<span
			v-else
			style="
				font-family: 'Onest', sans-serif;
				font-size: 96px;
				line-height: 1;
				font-weight: 800;
				color: #a78bfa;
			"
		>{{ displayIcon }}</span>
		<span
			style="
				font-family: 'Onest', sans-serif;
				font-size: 64px;
				font-weight: 800;
				letter-spacing: -0.04em;
				text-align: center;
				text-wrap: balance;
			"
		>{{ title }}</span>
	</div>
</template>

<script setup lang="ts">
import { computed } from "vue";

interface Props {
	title?: string;
	description?: string;
	type?: string;
	stage?: string;
	technologies?: string[];
	backgroundColor?: string;
	icon?: string;
	projectIcon?: string;
	projectSlug?: string;
}

const props = withDefaults(defineProps<Props>(), {
	title: "Project Details",
	description: "Project details page",
	type: "web-app",
	stage: "completed",
	technologies: () => ["nuxt", "vue"],
	backgroundColor: "#4b5563",
	icon: "💻",
	projectIcon: undefined,
	projectSlug: undefined,
});

const displayIcon = computed(() => {
	if (props.icon && props.icon !== "💻") {
		return props.icon;
	}
	const name = props.title?.split(" ")[0] || "P";
	return name.charAt(0).toUpperCase();
});

const computedProjectIcon = computed(() => {
	if (props.projectIcon) {
		return props.projectIcon;
	}
	if (props.projectSlug) {
		return `/projects/${props.projectSlug}/logo.svg`;
	}
	return undefined;
});
</script>
