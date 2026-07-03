/* ==========================================================================
   DOMUS — slider.js — Swiper.js initialization
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  if (typeof Swiper === 'undefined') return;

  const testimonialEl = document.querySelector('.testimonial-swiper');
  if (testimonialEl) {
    new Swiper('.testimonial-swiper', {
      loop: true,
      grabCursor: true,
      autoHeight: false,
      spaceBetween: 24,
      slidesPerView: 1,
      autoplay: { delay: 5000, disableOnInteraction: false },
      pagination: { el: '.testimonial-swiper .swiper-pagination', clickable: true },
      breakpoints: {
        768: { slidesPerView: 2 },
        1080: { slidesPerView: 3 }
      }
    });
  }

  const galleryPreviewEl = document.querySelector('.category-swiper');
  if (galleryPreviewEl) {
    new Swiper('.category-swiper', {
      slidesPerView: 'auto',
      spaceBetween: 16,
      freeMode: true,
      grabCursor: true
    });
  }
});
