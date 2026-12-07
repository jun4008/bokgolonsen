const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav');

function closeMenu() {
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
}

menu.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(isOpen));
});

nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
document.querySelector('.header .logo').addEventListener('click', closeMenu);

window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    closeMenu();
    menu.focus();
  }
});

const album = document.querySelector('#album');
const photos = Array.from(album.querySelectorAll('[data-lightbox]'));
const previous = document.querySelector('.album-prev');
const next = document.querySelector('.album-next');
const controls = document.querySelector('.album-controls');

function updateAlbumControls() {
  previous.disabled = album.scrollLeft <= 1;
  next.disabled = album.scrollLeft + album.clientWidth >= album.scrollWidth - 1;
}

function scrollPhoto(direction) {
  const first = photos[0].getBoundingClientRect();
  const second = photos[1].getBoundingClientRect();
  album.scrollBy({ left: direction * (second.left - first.left) });
}

if (photos.length > 1) {
  controls.hidden = false;
  previous.addEventListener('click', () => scrollPhoto(-1));
  next.addEventListener('click', () => scrollPhoto(1));
  album.addEventListener('scroll', updateAlbumControls, { passive: true });
  new ResizeObserver(updateAlbumControls).observe(album);
  updateAlbumControls();
}

const lightbox = document.querySelector('.lightbox');
const lightboxImage = lightbox.querySelector('img');
const caption = lightbox.querySelector('.lightbox-caption');
let activePhoto = 0;

function showPhoto(index) {
  activePhoto = (index + photos.length) % photos.length;
  const photo = photos[activePhoto];
  const image = photo.querySelector('img');
  lightboxImage.src = image.currentSrc || image.src;
  lightboxImage.alt = image.alt;
  const title = photo.closest('figure').querySelector('figcaption').textContent;
  caption.textContent = `${activePhoto + 1} / ${photos.length} · ${title}`;
}

photos.forEach((photo, index) => {
  photo.addEventListener('click', () => {
    showPhoto(index);
    lightbox.showModal();
  });
});

lightbox.querySelector('.lightbox-prev').addEventListener('click', () => showPhoto(activePhoto - 1));
lightbox.querySelector('.lightbox-next').addEventListener('click', () => showPhoto(activePhoto + 1));
lightbox.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());

lightbox.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    showPhoto(activePhoto + (event.key === 'ArrowRight' ? 1 : -1));
  }
});

lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) lightbox.close();
});
