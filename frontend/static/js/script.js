document.addEventListener('DOMContentLoaded', () => {
    const burger = document.getElementById('burger');
    const navLinks = document.getElementById('nav-links');
    const navClose = document.getElementById('nav-close');
    const overlay = document.getElementById('nav-overlay');
    const lightbox     = document.getElementById('lightbox');
    const lightboxImg  = document.getElementById('lightbox-img');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxOverlay = document.getElementById('lightbox-overlay');
    const prevBtn      = document.getElementById('lightbox-prev');
    const nextBtn      = document.getElementById('lightbox-next');
    const galleryImgs = Array.from(document.querySelectorAll('.gallery img'));

    function openMenu() {
        navLinks.classList.add('open');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // блокируем скролл
    }

    function closeMenu() {
        navLinks.classList.remove('open');
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    burger.addEventListener('click', openMenu);
    navClose.addEventListener('click', closeMenu);
    overlay.addEventListener('click', closeMenu); // клик по фону закрывает

    // Закрытие по клику на ссылку
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', closeMenu);
    });
    let currentIndex = 0;

    function openLightbox(index) {
        currentIndex = index;
        lightboxImg.src = galleryImgs[currentIndex].src;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
        lightboxImg.src = '';
    }

    function showPrev() {
        currentIndex = (currentIndex - 1 + galleryImgs.length) % galleryImgs.length;
        lightboxImg.src = '';
        // Небольшая задержка чтобы анимация переиграла
        requestAnimationFrame(() => {
            lightboxImg.src = galleryImgs[currentIndex].src;
        });
    }

    function showNext() {
        currentIndex = (currentIndex + 1) % galleryImgs.length;
        lightboxImg.src = '';
        requestAnimationFrame(() => {
            lightboxImg.src = galleryImgs[currentIndex].src;
        });
    }

    // Клик по фото в галерее
    galleryImgs.forEach((img, index) => {
        img.style.cursor = 'pointer';
        img.addEventListener('click', () => openLightbox(index));
    });

    // Кнопки
    lightboxClose.addEventListener('click', closeLightbox);
    lightboxOverlay.addEventListener('click', closeLightbox);
    prevBtn.addEventListener('click', showPrev);
    nextBtn.addEventListener('click', showNext);

    // Клавиатура
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape')      closeLightbox();
        if (e.key === 'ArrowLeft')   showPrev();
        if (e.key === 'ArrowRight')  showNext();
    });

    // Свайп на мобилке
    let touchStartX = 0;

    lightbox.addEventListener('touchstart', (e) => {
        touchStartX = e.touches[0].clientX;
    });

    lightbox.addEventListener('touchend', (e) => {
        const diff = touchStartX - e.changedTouches[0].clientX;
        if (Math.abs(diff) < 50) return; // слишком короткий свайп — игнорируем
        if (diff > 0) showNext();
        else showPrev();
});
});