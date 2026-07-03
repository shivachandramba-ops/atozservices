/* ==========================================================================
   DOMUS — script.js — Core interactivity
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {

  /* ---------------- Preloader ---------------- */
  const preloader = document.querySelector('.preloader');
  window.addEventListener('load', function () {
    if (preloader) setTimeout(() => preloader.classList.add('hide'), 350);
  });
  // Fallback in case 'load' already fired
  setTimeout(() => { if (preloader) preloader.classList.add('hide'); }, 2500);

  /* ---------------- AOS init ---------------- */
  if (window.AOS) {
    AOS.init({ duration: 800, easing: 'ease-out-cubic', once: true, offset: 60 });
  }

  /* ---------------- Sticky navbar ---------------- */
  const navbar = document.querySelector('.navbar');
  function handleScrollNav() {
    if (!navbar) return;
    if (window.scrollY > 40) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  }
  handleScrollNav();
  window.addEventListener('scroll', handleScrollNav);

  /* ---------------- Mobile drawer menu ---------------- */
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileDrawer = document.querySelector('.mobile-drawer');
  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', function () {
      menuToggle.classList.toggle('open');
      mobileDrawer.classList.toggle('open');
      document.body.style.overflow = mobileDrawer.classList.contains('open') ? 'hidden' : '';
    });
    mobileDrawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('open');
        mobileDrawer.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ---------------- Active nav link highlight ---------------- */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-drawer a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ---------------- Ripple effect on buttons ---------------- */
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const rect = btn.getBoundingClientRect();
      const ripple = document.createElement('span');
      const size = Math.max(rect.width, rect.height);
      ripple.className = 'ripple';
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
      ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
      btn.appendChild(ripple);
      setTimeout(() => ripple.remove(), 650);
    });
  });

  /* ---------------- Scroll-to-top button ---------------- */
  const fabTop = document.querySelector('.fab-top');
  if (fabTop) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 500) fabTop.classList.add('visible');
      else fabTop.classList.remove('visible');
    });
    fabTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ---------------- FAQ accordion ---------------- */
  document.querySelectorAll('.faq-item').forEach(item => {
    const q = item.querySelector('.faq-q');
    const a = item.querySelector('.faq-a');
    if (!q || !a) return;
    q.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(openItem => {
        if (openItem !== item) {
          openItem.classList.remove('open');
          openItem.querySelector('.faq-a').style.maxHeight = null;
        }
      });
      if (isOpen) {
        item.classList.remove('open');
        a.style.maxHeight = null;
      } else {
        item.classList.add('open');
        a.style.maxHeight = a.scrollHeight + 'px';
      }
    });
  });

  /* ---------------- Category chip filter (services page) ---------------- */
  const chips = document.querySelectorAll('.category-chip');
  const cards = document.querySelectorAll('.service-card');
  if (chips.length && cards.length) {
    chips.forEach(chip => {
      chip.addEventListener('click', () => {
        chips.forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        const filter = chip.dataset.filter || 'all';
        cards.forEach(card => {
          const match = filter === 'all' || card.dataset.category === filter;
          card.style.display = match ? '' : 'none';
        });
      });
    });
  }

  /* ---------------- Lightbox gallery ---------------- */
  const lightbox = document.querySelector('.lightbox');
  const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));
  let currentIndex = 0;

  function openLightbox(index) {
    if (!lightbox) return;
    currentIndex = index;
    updateLightbox();
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function updateLightbox() {
    const item = galleryItems[currentIndex];
    if (!item) return;
    const colorClass = item.querySelector('.placeholder-img').className.match(/pi-\d/)[0];
    const label = item.dataset.label || 'A to Z Smart Services project';
    const lbImg = lightbox.querySelector('.placeholder-img');
    lbImg.className = 'placeholder-img ' + colorClass;
    lightbox.querySelector('.lightbox-caption').textContent = label;
  }
  galleryItems.forEach((item, i) => {
    item.addEventListener('click', () => openLightbox(i));
  });
  if (lightbox) {
    lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
    const prevBtn = lightbox.querySelector('.lightbox-prev');
    const nextBtn = lightbox.querySelector('.lightbox-next');
    if (prevBtn) prevBtn.addEventListener('click', () => { currentIndex = (currentIndex - 1 + galleryItems.length) % galleryItems.length; updateLightbox(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { currentIndex = (currentIndex + 1) % galleryItems.length; updateLightbox(); });
    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight' && nextBtn) nextBtn.click();
      if (e.key === 'ArrowLeft' && prevBtn) prevBtn.click();
    });
  }
  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  /* ---------------- Category scroller (services page) drag-scroll ---------------- */
  const scroller = document.querySelector('.category-scroller');
  if (scroller) {
    let isDown = false, startX, scrollLeft;
    scroller.addEventListener('mousedown', (e) => { isDown = true; startX = e.pageX - scroller.offsetLeft; scrollLeft = scroller.scrollLeft; });
    scroller.addEventListener('mouseleave', () => isDown = false);
    scroller.addEventListener('mouseup', () => isDown = false);
    scroller.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - scroller.offsetLeft;
      scroller.scrollLeft = scrollLeft - (x - startX) * 1.2;
    });
  }

  /* ---------------- Current year in footer ---------------- */
  document.querySelectorAll('.current-year').forEach(el => { el.textContent = new Date().getFullYear(); });

});
