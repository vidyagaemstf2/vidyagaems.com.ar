<script lang="ts">
	let { onMobileToggle }: { onMobileToggle: () => void } = $props();
	let scrolled = $state(false);
</script>

<svelte:window onscroll={() => (scrolled = window.scrollY > 5)} />

<nav
	class={[
		'fixed top-0 left-0 right-0 z-50 flex items-center transition-all duration-300 px-5 lg:px-10',
		scrolled ? 'py-3 bg-navy/95 backdrop-blur-sm shadow-lg' : 'py-6 lg:py-10'
	]}
>
	<!-- Mobile hamburger -->
	<button
		class="flex items-center gap-3 lg:hidden"
		onclick={onMobileToggle}
		aria-label="Abrir menú"
	>
		<span class="flex flex-col gap-[5px]">
			<span class="block w-6 h-0.5 bg-offwhite"></span>
			<span class="block w-6 h-0.5 bg-offwhite"></span>
			<span class="block w-6 h-0.5 bg-offwhite"></span>
		</span>
		<span class="text-offwhite text-xs tracking-[2px] font-body font-medium">MENU</span>
	</button>

	<!-- Logo -->
	<a
		href="/"
		class="font-display text-offwhite text-2xl tracking-[4px] leading-none mx-auto lg:mx-0"
		aria-label="Vidya Gaems – Inicio"
	>
		VG
	</a>

	<!-- Desktop center nav -->
	<ul class="hidden lg:flex gap-0 mx-auto">
		<li>
			<a
				href="/bans/index.php?p=servers"
				target="_blank"
				rel="noopener noreferrer"
				class="block px-5 py-2 text-offwhite text-xs tracking-[2px] font-body hover:opacity-60 transition-opacity"
			>
				SERVERS
			</a>
		</li>
		<li>
			<a
				href="/bans"
				target="_blank"
				rel="noopener noreferrer"
				class="block px-5 py-2 text-offwhite text-xs tracking-[2px] font-body hover:opacity-60 transition-opacity"
			>
				SOURCEBANS
			</a>
		</li>
	</ul>

	<!-- Desktop right nav -->
	<ul class="hidden lg:flex">
		<li>
			<a
				href="/vip"
				class="block px-5 py-2 text-offwhite text-xs tracking-[2px] font-body hover:opacity-60 transition-opacity"
			>
				PEDIDO DE VIP
			</a>
		</li>
	</ul>
</nav>
