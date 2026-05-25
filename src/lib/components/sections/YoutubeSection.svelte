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
	id="youtube-section"
	class="relative min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-red"
	data-bg="#f03856"
>
	<div class="flex flex-col justify-center px-8 md:px-16 py-32 lg:py-0 relative z-10">
		<h2 class="reveal reveal-d1">VISITANOS<br />EN<br />YOUTUBE</h2>
		<p class="reveal reveal-d2 text-xl font-body mb-8" style="color: rgba(241,245,247,0.8)">
			En nuestro canal podras encontrar las mejores presentaciones oficiales de nuestros mapas,
			eventos en vivos, demos enviadas por los usuarios y mucho más! Visitanos!
		</p>
		<div class="reveal reveal-d3">
			<a
				href="https://www.youtube.com/channel/UCqYe0OlswpGcJLe0wI0AQmw"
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
				src="/images/statues/statue_1_red.png"
				alt=""
				class="h-full w-auto object-contain object-bottom"
			/>
		</div>
	</div>
</section>
