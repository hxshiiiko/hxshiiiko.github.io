<template>
	<section class="hero">
		<div class="hero-content">
			<h1 class="hero-title">
				{{ $t("hero.greeting") }}
				<img
					src="/images/waving-hand.svg"
					alt="waving-hand"
					class="waving-hand"
					width="48"
					height="48"
					loading="lazy"
				/>
			</h1>
			<p class="hero-subtitle">
				<i18n-t keypath="hero.subtitle" tag="span">
					<span class="highlight">
						<span class="brand-logo">reze</span>
					</span>
					{{ preciseAge }}
				</i18n-t>
			</p>

			<ActivityTags />
		</div>
	</section>
</template>

<script setup>
import { computed } from "vue";
import ActivityTags from "./ActivityTags.vue";

function getPreciseAge(birthDate) {
	const today = new Date();
	let age = today.getFullYear() - birthDate.getFullYear();
	const m = today.getMonth() - birthDate.getMonth();
	if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) age--;
	return age;
}

const preciseAge = computed(() => getPreciseAge(new Date("2006-09-30")));
</script>

<style scoped>
.hero {
	position: relative;
	min-height: clamp(480px, 70dvh, 720px);
	border: 0;
	background: transparent;
	padding: clamp(3rem, 6vw, 5rem) 0;
	justify-content: center;
	overflow: hidden;
}

.hero::before {
	content: "";
	position: absolute;
	top: -25%;
	right: -20%;
	width: min(55vw, 640px);
	aspect-ratio: 1;
	border-radius: 50%;
	background: radial-gradient(
		circle,
		var(--accent-soft) 0%,
		transparent 70%
	);
	pointer-events: none;
	z-index: 0;
}

.hero::after {
	content: "";
	position: absolute;
	bottom: -30%;
	left: -20%;
	width: min(45vw, 520px);
	aspect-ratio: 1;
	border-radius: 50%;
	background: radial-gradient(
		circle,
		var(--gradient-2) 0%,
		transparent 70%
	);
	pointer-events: none;
	z-index: 0;
}

.hero-content {
	position: relative;
	z-index: 1;
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: clamp(1rem, 2.5vw, 2rem);
}

.hero-title {
	display: inline-flex;
	align-items: center;
	gap: 0.75rem;
	margin: 0;
	font-size: clamp(2.75rem, 8vw, 6rem);
	font-weight: 800;
	letter-spacing: -0.04em;
	line-height: 1.02;
	color: var(--text);
}

.waving-hand {
	width: clamp(1.5rem, 4vw, 3rem);
	height: auto;
}

html:not(.dark) .waving-hand {
	filter: invert(1);
}

.hero-subtitle {
	margin: 0;
	font-size: clamp(1rem, 2vw, 1.375rem);
	line-height: 1.6;
	color: var(--text-secondary);
	text-align: center;
}

.highlight {
	display: inline-flex;
	align-items: center;
	vertical-align: middle;
	height: 1.2em;
}

.brand-logo {
	font-weight: 800;
	white-space: nowrap;
	color: var(--accent);
	background: none;
}
</style>
