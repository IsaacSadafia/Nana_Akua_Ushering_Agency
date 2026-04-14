// ================= SCROLL ANIMATION =================
const faders = document.querySelectorAll('.fade');

window.addEventListener('scroll', () => {
    faders.forEach(el => {
        const rect = el.getBoundingClientRect();
        if(rect.top < window.innerHeight - 100){
            el.classList.add('show');
        }
    });
});

// ================= LIGHTBOX =================
const galleryItems = [...document.querySelectorAll('.gallery-item')];
const lightbox = document.getElementById('lightbox');
const overlay = document.getElementById('lightbox-overlay');
const imgEl = document.getElementById('lightbox-img');
const captionEl = document.querySelector('.lightbox-caption');
const closeBtn = document.querySelector('.lightbox-close');
const nextBtn = document.querySelector('.lightbox-next');
const prevBtn = document.querySelector('.lightbox-prev');
let currentIndex = 0;

function openLightbox(index) {
    const item = galleryItems[index];
    if (!item) return;
    imgEl.src = item.src;
    captionEl.textContent = item.alt || `Image ${index + 1}`;
    currentIndex = index;
    lightbox.classList.remove('lightbox-hidden');
    overlay.classList.remove('overlay-hidden');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    lightbox.classList.add('lightbox-hidden');
    overlay.classList.add('overlay-hidden');
    document.body.style.overflow = '';
}

function showNext() {
    currentIndex = (currentIndex + 1) % galleryItems.length;
    openLightbox(currentIndex);
}

function showPrev() {
    currentIndex = (currentIndex - 1 + galleryItems.length) % galleryItems.length;
    openLightbox(currentIndex);
}

galleryItems.forEach((el, i) => {
    el.addEventListener('click', () => openLightbox(i));
});

closeBtn.addEventListener('click', closeLightbox);
overlay.addEventListener('click', closeLightbox);
nextBtn.addEventListener('click', (e) => { e.stopPropagation(); showNext(); });
prevBtn.addEventListener('click', (e) => { e.stopPropagation(); showPrev(); });

document.addEventListener('keydown', (e) => {
    if (lightbox.classList.contains('lightbox-hidden')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') showNext();
    if (e.key === 'ArrowLeft') showPrev();
});

