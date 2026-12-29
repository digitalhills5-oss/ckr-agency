const PLATFORMS = {
	yandex: {
		title: 'Примеры на поиске Яндекса',
		desc: 'Так может выглядеть ваше объявление в поисковой выдаче Яндекса. Мы поможем подобрать эффективные заголовки, тексты, изображения и расширения, чтобы ваша реклама привлекала внимание и приносила клиентов.',
	},
	yamail: {
		title: 'Примеры в Яндекс.Почте',
		desc: 'Реклама показывается над списком писем и внутри открытых писем. Формат с изображением, заголовком и кнопкой — заметный, но ненавязчивый.',
	},
	dzen: {
		title: 'Примеры в Дзене',
		desc: 'Промопосты в ленте Дзена выглядят как обычный контент: обложка, заголовок и короткое описание. Хорошо работают на прогрев аудитории.',
	},
	avito: {
		title: 'Примеры на Авито',
		desc: 'Объявление с фото, ценой и кнопкой. Продвижение поднимает его в выдаче по нужным запросам и категориям вашего города.',
	},
	vk: {
		title: 'Примеры ВКонтакте',
		desc: 'Запись с кнопкой в ленте или рекламный блок сообщества: изображение, цепляющий заголовок и понятный призыв к действию.',
	},
	rsya: {
		title: 'Примеры в РСЯ',
		desc: 'Баннеры и текстово-графические объявления на тысячах сайтов-партнёров Яндекса. Догоняем тех, кто уже интересовался вашим продуктом.',
	}
};

const NICHES = {
	realty: {
		link: 'Квартиры от застройщика',
		text: 'Студии и 1–3-комнатные квартиры в 10 минутах от метро. Ипотека от 6%, скидки при 100% оплате.',
	},
	medicine: {
		link: 'Лечение зубов без боли',
		text: 'Приём в день обращения. Имплантация под ключ за 3 визита. Гарантия на лечение до 5 лет.',
	},
	production: {
		link: 'Токарные и фрезерные работы',
		text: 'Изготовим детали по вашим чертежам от 1 штуки. Собственный цех, сроки от 3 дней.',
	},
	beauty: {
		link: 'Салон красоты в центре',
		text: 'Маникюр, стрижки и окрашивание у топ-мастеров. Скидка 20% на первое посещение.',
	},
	restyling: {
		link: 'Перетяжка и реставрация мебели',
		text: 'Обновим диваны и кресла за 5 дней с вывозом и доставкой. Более 500 образцов тканей.',
	},
	commerce: {
		link: 'Всё для HoReCa оптом',
		text: 'Холодильное и тепловое оборудование от производителя. Доставка по России, монтаж под ключ.',
	},
	travel: {
		link: 'Туры из Москвы со скидкой до 40%',
		text: 'Подбор тура за 15 минут. Вылёты каждый день, отели проверены лично. Рассрочка без переплат.',
	},
	rsya: {
		link: 'Ваш баннер на 40 000 площадок',
		text: 'Показы объявлений тем, кто уже искал ваш продукт. Оплата за клики, а не за показы.',
	}
};

const platforms = [...document.querySelectorAll('#mockPlatforms button')];
const niches = [...document.querySelectorAll('#mockNiches button')];
const title = document.querySelector('#mockTitle');
const description = document.querySelector('#mockDesc');
const example = document.querySelector('#mockExample');
const exampleTitle = document.querySelector('#mockExampleTitle');
const exampleText = document.querySelector('#mockExampleText');
const gallery = document.querySelector('#mockGallery');
const empty = document.querySelector('#mockEmpty');
let platform = 'yandex';
let niche = 'all';

function render() {
  const copy = PLATFORMS[platform];
  const hasPhotos = platform === 'yandex' && (niche === 'all' || niche === 'realty');
  const textExample = hasPhotos ? null : NICHES[niche];
  title.textContent = copy.title;
  description.textContent = copy.desc;
  example.hidden = !textExample;
  if (textExample) {
    exampleTitle.textContent = textExample.link;
    exampleText.textContent = textExample.text;
  }
  gallery.hidden = !hasPhotos;
  empty.hidden = hasPhotos;
}

function bindFilters(buttons, onSelect) {
  for (const button of buttons) {
    button.addEventListener('click', () => {
      for (const option of buttons) {
        option.setAttribute('aria-pressed', String(option === button));
      }
      onSelect(button);
      render();
    });
  }
}

bindFilters(platforms, button => { platform = button.dataset.platform; });
bindFilters(niches, button => { niche = button.dataset.niche; });

const slides = [...gallery.querySelectorAll('button')];
const viewer = document.querySelector('#mockViewer');
const viewerImage = document.querySelector('#mockViewerImage');
const viewerCaption = document.querySelector('#mockViewerCaption');
let currentSlide = 0;
let opener;

function showSlide(index) {
  currentSlide = (index + slides.length) % slides.length;
  const slide = slides[currentSlide];
  const image = slide.querySelector('img');
  viewerImage.src = image.src;
  viewerImage.alt = image.alt;
  viewerCaption.textContent = `${currentSlide + 1} / ${slides.length} · ${slide.querySelector('span').textContent}`;
}

slides.forEach((button, index) => {
  button.addEventListener('click', () => {
    opener = button;
    showSlide(index);
    viewer.showModal();
  });
});

document.querySelector('#mockPrevious').addEventListener('click', () => showSlide(currentSlide - 1));
document.querySelector('#mockNext').addEventListener('click', () => showSlide(currentSlide + 1));
viewer.querySelector('.viewer-close').addEventListener('click', () => viewer.close());
viewer.addEventListener('close', () => opener?.focus());
viewer.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    showSlide(currentSlide + (event.key === 'ArrowLeft' ? -1 : 1));
  }
});
