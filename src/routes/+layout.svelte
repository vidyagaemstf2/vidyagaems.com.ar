<script lang="ts">
	import './layout.css';
	import Navbar from '$lib/components/Navbar.svelte';
	import MobileMenu from '$lib/components/MobileMenu.svelte';
	import { pageScroll } from '$lib/state/pageScroll.svelte';

	let { children } = $props();
	let mobileMenuOpen = $state(false);
</script>

<svelte:head>
	<title>Vidya Gaems TF2</title>
	<link rel="icon" href="/favicon.ico" />
	<link rel="stylesheet" href="/fonts/knockout/knockout.css" />
</svelte:head>

<div class="site-wrapper" style:background-color={pageScroll.bgColor}>
	<Navbar onMobileToggle={() => (mobileMenuOpen = true)} />
	<MobileMenu bind:open={mobileMenuOpen} />
	{@render children()}
</div>
