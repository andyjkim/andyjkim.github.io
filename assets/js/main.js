(function () {
	document.getElementById('year').textContent = new Date().getFullYear();

	var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	if (reducedMotion || !('IntersectionObserver' in window)) {
		return;
	}

	var sections = document.querySelectorAll('.section');
	sections.forEach(function (el) {
		el.classList.add('reveal');
	});

	var observer = new IntersectionObserver(
		function (entries) {
			entries.forEach(function (entry) {
				if (entry.isIntersecting) {
					entry.target.classList.add('is-visible');
					observer.unobserve(entry.target);
				}
			});
		},
		{ threshold: 0.1 }
	);

	sections.forEach(function (el) {
		observer.observe(el);
	});
})();