const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

// 첫 화면 로딩 문구를 자연스럽게 숨깁니다.
window.addEventListener('load', () => {
  setTimeout(() => $('.loader')?.classList.add('done'), 250);
});

// 스크롤하면 상단 메뉴 배경, 맨 위 버튼, 메인 사진 시차 효과가 적용됩니다.
const header = $('.header');
const topButton = $('.top-btn');

window.addEventListener('scroll', () => {
  header?.classList.toggle('solid', window.scrollY > 40);
  topButton?.classList.toggle('show', window.scrollY > 600);
  document.documentElement.style.setProperty(
    '--para',
    `${Math.min(window.scrollY * 0.14, 90)}px`,
  );
}, { passive: true });

// 모바일 햄버거 메뉴입니다.
$('.menu')?.addEventListener('click', (event) => {
  const nav = $('#nav');
  nav.classList.toggle('open');
  event.currentTarget.setAttribute('aria-expanded', nav.classList.contains('open'));
});

$$('#nav a').forEach((link) => {
  link.addEventListener('click', () => $('#nav').classList.remove('open'));
});

topButton?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// 화면에 들어온 콘텐츠가 천천히 나타납니다.
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('in');
  });
}, { threshold: 0.12 });

$$('.reveal').forEach((element) => observer.observe(element));

// 갤러리 사진을 클릭하면 큰 이미지로 보여줍니다.
const lightbox = $('.lightbox');
const lightboxImage = $('.lightbox > img');

$$('[data-lightbox]').forEach((button) => {
  button.addEventListener('click', () => {
    const image = $('img', button);
    if (image && lightboxImage) {
      lightboxImage.src = image.src;
      lightboxImage.alt = image.alt;
    }
    lightbox?.classList.add('show');
    lightbox?.setAttribute('aria-hidden', 'false');
  });
});

$('.lightbox button')?.addEventListener('click', () => {
  lightbox?.classList.remove('show');
  lightbox?.setAttribute('aria-hidden', 'true');
});

window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    lightbox?.classList.remove('show');
    $('#nav')?.classList.remove('open');
  }
});
