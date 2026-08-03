// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	compatibilityDate: "2025-07-15",
	devtools: { enabled: true },

	modules: [
		"@nuxtjs/seo",
		"@nuxt/content",
		"@nuxt/eslint",
		"@nuxt/fonts",
		"@nuxtjs/color-mode",
		"@nuxtjs/i18n",
		"nuxt-vitalizer",
		// "nuxt-yandex-metrika", // replaced by plugins/yandex-metrika.client.ts
		"@nuxt/icon",
		"nuxt-gtag",
	],

	gtag: {
		id: "G-M7CK5DXGR9",
		enabled: process.env.NODE_ENV === "production",
	},

	// yandexMetrika: { // replaced by plugins/yandex-metrika.client.ts
	// 	id: "103699281",
	// 	verification: "6fb57a93002b4804",
	// 	options: {
	// 		clickmap: true,
	// 		trackLinks: true,
	// 		accurateTrackBounce: true,
	// 		webvisor: true,
	// 	},
	// },

	vitalizer: {
		disablePrefetchLinks: true,
	},

	fonts: {
		families: [
			{
				name: "Onest",
				provider: "local",
				src: "/fonts/Onest-variable.woff2",
				weight: "100 900",
				style: "normal",
			},
			{
				name: "Unbounded",
				provider: "google",
				weight: "400 700",
			},
		],
		// Оптимизация:
		defaults: {
			preload: true,
		},
	},

	css: ["~/styles.css"],

	colorMode: {
		preference: "system",
		fallback: "dark",
		storage: "localStorage",
		classPrefix: "",
		classSuffix: "",
	},

	i18n: {
		locales: [
			{
				code: "en",
				iso: "en-US",
				language: "en-US",
				name: "English",
				file: "en.json",
			},
			{
				code: "ru",
				iso: "ru-RU",
				language: "ru-RU",
				name: "Русский",
				file: "ru.json",
			},
		],
		defaultLocale: "en",
		strategy: "prefix_and_default",
		baseUrl: "https://hxshiiiko.github.io",
		detectBrowserLanguage: {
			useCookie: true,
			cookieKey: "i18n_redirected",
			redirectOn: "root",
		},
	},

	// Конфигурация nuxt-og-image
	ogImage: {
		zeroRuntime: true,
		defaults: {
			width: 1200,
			height: 630,
		},
	},

	icon: {
		clientBundle: {
			scan: true,
		},
	},

	app: {
		head: {
			charset: "utf-8",
			viewport: "width=device-width, initial-scale=1",
			link: [
				{ rel: "icon", type: "image/png", href: "/logoaura.png" },
				{ rel: "apple-touch-icon", href: "/logoaura.png" },
				{ rel: "manifest", href: "/site.webmanifest" },
			],
		},
		pageTransition: { name: "page", mode: "out-in" },
	},

	// Производительность
	nitro: {
		compressPublicAssets: true,
		prerender: {
			crawlLinks: true,
			failOnError: false,
		},
	},

	experimental: {
		payloadExtraction: true,
		viewTransition: false,
	},

	site: {
		name: "reze",
		url: "https://hxshiiiko.github.io",
		description: "Frontend dev & designer. Crafting modern web apps with focus on UX/UI and performance.",
		defaultLocale: "en",
		indexable: true,
		trailingSlash: true,
	},

	seo: {
		meta: {
			twitterCard: "summary_large_image",
			ogType: "website",
			ogSiteName: "reze",
		},
	},

	schemaOrg: {
		identity: {
			type: "Person",
			name: "reze",
			url: "https://hxshiiiko.github.io",
			sameAs: [
				"https://t.me/rezedoto",
			],
		},
		defaults: true,
		minify: true,
	},

	sitemap: {
		// i18n автоматически добавит hreflang
	},

	robots: {
		blockNonSeoBots: true,
	},
	vite: {
		optimizeDeps: {
			include: [
				"@vue/devtools-core",
				"@vue/devtools-kit",
				"gsap",
				"gsap/Draggable",
				"gsap/ScrollTrigger",
				"gsap/ScrollToPlugin",
				"@vueuse/core",
			],
		},
	},
});
