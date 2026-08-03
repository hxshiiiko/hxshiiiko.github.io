<template>
	<footer role="contentinfo">
		<div class="footer-content">
			<div class="copyright">
				© {{ currentYear }} reze
				<span class="divider">|</span>
				<span class="tech-stack">
					{{ $t("footer.madeWith") }} <span class="heart">♥</span> & CSS
				</span>
			</div>

		</div>
	</footer>
</template>

<script setup>
const currentYear = new Date().getFullYear();
</script>

<style scoped>
footer {
	background: var(--bg-secondary);
	border: 1px solid var(--border);
	border-radius: 16px;
	padding: 1.5rem 2rem;
	color: var(--text);
	margin-top: 3rem;
}

.footer-content {
	display: flex;
	justify-content: space-between;
	align-items: center;
	flex-wrap: wrap;
	gap: 1rem;
	font-size: 0.95rem;
}

.copyright {
	display: flex;
	align-items: center;
	gap: 0.5rem;
	opacity: 0.7;
	font-weight: 500;
}

.divider {
	opacity: 0.3;
}

.heart {
	display: inline-block;
	color: var(--accent);
}

@media (max-width: 640px) {
	.footer-content {
		flex-direction: column;
		justify-content: center;
		text-align: center;
		gap: 1.5rem;
	}
}
</style>
