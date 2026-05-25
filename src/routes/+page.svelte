<script lang="ts">
	import HeroSection from '$lib/components/sections/HeroSection.svelte';
	import YoutubeSection from '$lib/components/sections/YoutubeSection.svelte';
	import SteamSection from '$lib/components/sections/SteamSection.svelte';
	import DiscordSection from '$lib/components/sections/DiscordSection.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import { pageScroll } from '$lib/state/pageScroll.svelte';

	$effect(() => {
		function onScroll() {
			const mid = window.scrollY + window.innerHeight / 2;
			const sections = document.querySelectorAll<HTMLElement>('[data-bg]');
			for (const section of Array.from(sections).reverse()) {
				if (section.offsetTop <= mid) {
					pageScroll.bgColor = section.dataset.bg ?? '#082c4c';
					break;
				}
			}
		}
		window.addEventListener('scroll', onScroll, { passive: true });
		onScroll();
		return () => window.removeEventListener('scroll', onScroll);
	});

	$effect(() => {
		const els = document.querySelectorAll('.reveal');
		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						entry.target.classList.add('visible');
						observer.unobserve(entry.target);
					}
				}
			},
			{ threshold: 0.1 }
		);
		els.forEach((el) => observer.observe(el));
		return () => observer.disconnect();
	});
</script>

<HeroSection />
<YoutubeSection />
<SteamSection />
<DiscordSection />
<Footer />
