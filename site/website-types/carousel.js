for (const carousel of document.querySelectorAll('.ckr-website-types__carousel')) {
  const slides = [...carousel.querySelectorAll('.ckr-website-types__image')];
  if (slides.length < 2) continue;

  let activeIndex = 0;
  const dots = document.createElement('div');
  dots.className = 'ckr-website-types__dots';
  dots.setAttribute('role', 'group');
  dots.setAttribute('aria-label', 'Выбор слайда');

  function show(index) {
    activeIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, position) => {
      const active = position === activeIndex;
      slide.hidden = !active;
      dots.children[position].setAttribute('aria-current', String(active));
    });
  }

  function createButton(className, label, onClick) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = className;
    button.setAttribute('aria-label', label);
    button.addEventListener('click', onClick);
    return button;
  }

  slides.forEach((slide, index) => {
    dots.append(createButton('ckr-website-types__dot', `Слайд ${index + 1} из ${slides.length}`, () => show(index)));
  });

  const previous = createButton('ckr-website-types__arrow ckr-website-types__arrow--prev', 'Предыдущий слайд', () => show(activeIndex - 1));
  const next = createButton('ckr-website-types__arrow ckr-website-types__arrow--next', 'Следующий слайд', () => show(activeIndex + 1));
  carousel.append(previous, next, dots);
  show(0);

  carousel.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    show(activeIndex + (event.key === 'ArrowLeft' ? -1 : 1));
  });
}
