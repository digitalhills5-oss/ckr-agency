/* CKR — интерактив новых страниц: карусель hero (landings) и мокап предпросмотра рекламы (advert) */
(function () {
	'use strict';

	/* ---------- Карусель примеров лендингов ---------- */
	function initCarousel(root) {
		var track = root.querySelector('.ckr-carousel__track');
		var slides = Array.prototype.slice.call(root.querySelectorAll('.ckr-carousel__slide'));
		var dotsBox = root.querySelector('.ckr-carousel__dots');
		if (!track || slides.length === 0 || !dotsBox) return;

		var index = 0;
		var timer = null;
		var INTERVAL = 4500;

		// Точки навигации (как в макете: активная — золотая)
		var dots = slides.map(function (_, i) {
			var b = document.createElement('button');
			b.type = 'button';
			b.className = 'ckr-carousel__dot';
			b.setAttribute('aria-label', 'Слайд ' + (i + 1));
			b.addEventListener('click', function () {
				goTo(i);
				restart();
			});
			dotsBox.appendChild(b);
			return b;
		});

		function goTo(i) {
			index = (i + slides.length) % slides.length;
			track.style.transform = 'translateX(-' + index * 100 + '%)';
			dots.forEach(function (d, k) {
				d.classList.toggle('active', k === index);
			});
		}

		function next() { goTo(index + 1); }
		function restart() {
			stop();
			timer = setInterval(next, INTERVAL);
		}
		function stop() {
			if (timer) { clearInterval(timer); timer = null; }
		}

		// Пауза при наведении
		root.addEventListener('mouseenter', stop);
		root.addEventListener('mouseleave', restart);

		// Свайп / перетаскивание
		var startX = null;
		var dragging = false;
		var viewport = root.querySelector('.ckr-carousel__viewport');

		function onDown(x) { startX = x; dragging = true; stop(); }
		function onUp(x) {
			if (!dragging) return;
			dragging = false;
			var dx = x - startX;
			if (Math.abs(dx) > 40) goTo(index + (dx < 0 ? 1 : -1));
			restart();
		}
		viewport.addEventListener('pointerdown', function (e) { onDown(e.clientX); });
		window.addEventListener('pointerup', function (e) { onUp(e.clientX); });
		viewport.addEventListener('touchstart', function (e) { onDown(e.touches[0].clientX); }, { passive: true });
		viewport.addEventListener('touchend', function (e) { onUp(e.changedTouches[0].clientX); });

		goTo(0);
		restart();
	}

	/* ---------- Слайдер карточек «Выводы» ---------- */
	function initVyvodySlider(root) {
		var track = root.querySelector('.vyvody-slider__track');
		var arrows = Array.prototype.slice.call(root.querySelectorAll('.vyvody-slider__arrow'));
		if (!track || arrows.length === 0) return;

		function step() {
			var card = track.querySelector('.vyvody-card');
			if (!card) return track.clientWidth;
			var gap = parseFloat(getComputedStyle(track).columnGap) || 24;
			return card.getBoundingClientRect().width + gap;
		}

		function updateArrows() {
			var max = track.scrollWidth - track.clientWidth - 2;
			arrows.forEach(function (a) {
				var dir = parseInt(a.dataset.dir, 10);
				a.disabled = dir < 0 ? track.scrollLeft <= 2 : track.scrollLeft >= max;
			});
		}

		arrows.forEach(function (a) {
			a.addEventListener('click', function () {
				track.scrollBy({ left: step() * parseInt(a.dataset.dir, 10), behavior: 'smooth' });
			});
		});
		track.addEventListener('scroll', updateArrows, { passive: true });
		window.addEventListener('resize', updateArrows);

		// Перетаскивание мышью (на тачах работает нативный скролл)
		var startX = 0, startScroll = 0, dragging = false, moved = false;
		track.addEventListener('pointerdown', function (e) {
			if (e.pointerType !== 'mouse') return;
			dragging = true; moved = false;
			startX = e.clientX; startScroll = track.scrollLeft;
		});
		window.addEventListener('pointermove', function (e) {
			if (!dragging) return;
			var dx = e.clientX - startX;
			if (Math.abs(dx) > 6) {
				moved = true;
				track.classList.add('vyvody-slider__track_drag');
				track.scrollLeft = startScroll - dx;
			}
		});
		window.addEventListener('pointerup', function () {
			if (!dragging) return;
			dragging = false;
			track.classList.remove('vyvody-slider__track_drag');
		});
		// Не открываем попап, если карточку тянули
		track.addEventListener('click', function (e) {
			if (moved) {
				e.preventDefault();
				e.stopPropagation();
				moved = false;
			}
		}, true);

		updateArrows();
	}

	document.addEventListener('DOMContentLoaded', function () {
		var carousel = document.querySelector('#heroCarousel');
		if (carousel) initCarousel(carousel);

		var vyvody = document.querySelector('#vyvodySlider');
		if (vyvody) initVyvodySlider(vyvody);
	});
})();
