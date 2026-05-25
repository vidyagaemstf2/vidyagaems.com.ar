<script lang="ts">
	let statueOffset = $state(0);

	function parallaxScroll(node: HTMLElement) {
		function update() {
			const rect = node.getBoundingClientRect();
			statueOffset = rect.top * 0.12;
		}
		window.addEventListener('scroll', update, { passive: true });
		update();
		return () => window.removeEventListener('scroll', update);
	}
</script>

<section
	{@attach parallaxScroll}
	id="discord-section"
	class="relative min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-sky"
	data-bg="#25b5e9"
>
	<div class="flex flex-col justify-center px-8 md:px-16 py-32 lg:py-0 relative z-10">
		<h2 class="reveal reveal-d1">GRUPO DE<br />DISCORD</h2>
		<p class="reveal reveal-d2 text-xl font-body mb-8" style="color: rgba(241,245,247,0.8)">
			Unete a nuestra comunidad de Discord, para estar al tanto de los últimos cambios sobre los
			servidores!
		</p>
		<div class="reveal reveal-d3">
			<a
				href="https://discord.gg/UyAafRG"
				target="_blank"
				rel="noopener noreferrer"
				class="btn-cta"
			>
				CLICK AQUI PARA IR →
			</a>
		</div>
	</div>

	<div class="hidden lg:block relative overflow-hidden" aria-hidden="true">
		<div
			class="absolute inset-x-0 bottom-0 flex justify-center items-end h-[110%]"
			style:transform="translateY({statueOffset}px)"
		>
			<img
				src="/images/statues/statue_3_blue.png"
				alt=""
				class="h-full w-auto object-contain object-bottom"
			/>
		</div>
	</div>
</section>
