document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('Navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');

  if (!header || !hamburger || !navLinks) {
    console.error(
      'Navbar init gagal — cek id di HTML: #Navbar, #hamburger, #nav-links harus ada persis seperti ini.',
      { header, hamburger, navLinks }
    );
    return;
  }

  const links = navLinks.querySelectorAll('a');

  const SCROLL_THRESHOLD = 40;

  // ---------- Navbar blur on scroll ----------
  function handleScroll() {
    if (window.scrollY > SCROLL_THRESHOLD) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // ---------- Toggle hamburger menu ----------
  function toggleMenu() {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('active', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  hamburger.addEventListener('click', toggleMenu);

  // Auto-close menu when a link is clicked (mobile)
  links.forEach((link) => {
    link.addEventListener('click', () => {
      if (navLinks.classList.contains('open')) {
        toggleMenu();
      }
    });
  });

  // ---------- Rotating greeting animation ----------
  const greetingEl = document.getElementById('greeting');

  if (greetingEl) {
    const greetings = [
      'Hi',        // English
      'Hello',     // English
      'Halo',      // Indonesian
      'Bonjour',   // French
      'Hola',      // Spanish
      'Ciao',      // Italian
      'こんにちは', // Japanese
      '안녕하세요', // Korean
      '你好',       // Chinese
      'Hallo',     // German
    ];

    let index = 0;
    const DISPLAY_TIME = 1800; // ms each word is shown
    const FADE_TIME = 250;     // ms fade transition duration (match CSS)

    setInterval(() => {
      greetingEl.classList.add('fade');

      setTimeout(() => {
        index = (index + 1) % greetings.length;
        greetingEl.textContent = greetings[index];
        greetingEl.classList.remove('fade');
      }, FADE_TIME);
    }, DISPLAY_TIME);
  }

  // ---------- Projects carousel: infinite loop, responsive visible count ----------
  const viewport = document.getElementById('carouselViewport');
  const originalTrack = document.getElementById('projects-track');
  const dotsWrap = document.getElementById('projects-dots');
  const prevBtn = document.getElementById('carouselPrev');
  const nextBtn = document.getElementById('carouselNext');

  if (viewport && originalTrack && dotsWrap && prevBtn && nextBtn) {
    const originalCards = Array.from(originalTrack.children);
    const total = originalCards.length;

    // ---------- Breakpoint rules ----------
    // Mobile   (<760px)   : 1 card aktif, TANPA peek kiri-kanan
    // Tablet   (760-1023) : 2 card aktif, TANPA peek kiri-kanan
    // Desktop  (>=1024px) : peek kiri-kanan aktif, jumlah card aktif
    //                       menyesuaikan resolusi (Full HD / 2K / 4K)
    function getConfig() {
      const w = window.innerWidth;
      if (w >= 2560) return { count: Math.min(3, total), peek: true };  // 4K
      if (w >= 1920) return { count: Math.min(2, total), peek: true };  // 2K
      if (w >= 1024) return { count: Math.min(1, total), peek: true };  // Full HD desktop
      if (w >= 760) return { count: Math.min(2, total), peek: false };  // Tablet
      return { count: Math.min(1, total), peek: false };                // Mobile
    }

    // Buat 3 salinan penuh (kiri-tengah-kanan) supaya efek muter/infinite mulus
    const track = document.createElement('div');
    track.className = 'projects-grid';
    track.id = 'projects-track';

    let extendedCards = [];
    for (let copy = 0; copy < 3; copy++) {
      originalCards.forEach((card) => {
        const clone = card.cloneNode(true);
        track.appendChild(clone);
        extendedCards.push(clone);
      });
    }
    originalTrack.replaceWith(track);

    // pointer = posisi index di extendedCards yang lagi jadi "card pertama aktif"
    let pointer = total; // mulai dari salinan tengah, index asli ke-0
    let config = getConfig();

    // Flag supaya klik next/prev beruntun gak numpuk sebelum transisi kelar
    let isTransitioning = false;

    // Bikin dots sesuai jumlah project asli
    originalCards.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.setAttribute('aria-label', `Go to project ${i + 1}`);
      dot.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(dot);
    });
    const dots = Array.from(dotsWrap.children);

    // Pakai offsetWidth (bukan getBoundingClientRect) supaya tidak
    // terpengaruh transform:scale() dari state blur/aktif card.
    function cardStep() {
      const card = extendedCards[0];
      const gap = parseFloat(getComputedStyle(track).gap) || 0;
      return card.offsetWidth + gap;
    }

    function render(animate) {
      config = getConfig();
      const { count: visibleCount, peek } = config;
      const step = cardStep();
      const gap = parseFloat(getComputedStyle(track).gap) || 0;

      // Kalau ada peek: geser 1 card ke kiri supaya card sebelum pointer
      // nyembul di tepi kiri viewport. Kalau tidak ada peek, pointer
      // langsung nempel di tepi kiri (nggak ada yang nyembul).
      const offset = peek ? (pointer - 1) * step : pointer * step;

      track.classList.toggle('is-animating', animate);
      track.style.transform = `translateX(-${offset}px)`;

      // Lebar viewport: kalau peek aktif, sediakan slot ekstra kiri+kanan.
      // Kalau tidak, pas persis sejumlah card aktif saja.
      const slots = visibleCount + (peek ? 2 : 0);
      const desiredWidth = step * slots - gap;
      const arrowsSpace =
        prevBtn.offsetWidth + nextBtn.offsetWidth + gap * 2 || 160;
      const availableWidth = viewport.parentElement.clientWidth - arrowsSpace;
      viewport.style.maxWidth = `${Math.min(desiredWidth, availableWidth)}px`;

      extendedCards.forEach((card, i) => {
        const isActive = i >= pointer && i < pointer + visibleCount;
        card.classList.toggle('is-active', isActive);
      });

      const realIndex = ((pointer % total) + total) % total;
      dots.forEach((dot, i) => dot.classList.toggle('is-active', i === realIndex));
    }

    // transitionend itu bubbling: tiap .project-card juga punya transition
    // sendiri (opacity/transform/filter) yang ikut kepicu saat is-active
    // berubah, dan event-nya menggelembung sampai ke `track`. Tanpa filter
    // ini, afterTransition() jalan berkali-kali dari sumber yang salah.
    function afterTransition(e) {
      if (e.target !== track || e.propertyName !== 'transform') return;

      if (pointer >= total * 2) {
        pointer -= total;
        track.classList.remove('is-animating');
        void track.offsetHeight; // force reflow biar loncatan tidak ikut keanimasi
        render(false);
      } else if (pointer < total) {
        pointer += total;
        track.classList.remove('is-animating');
        void track.offsetHeight;
        render(false);
      }

      isTransitioning = false;
    }

    function next() {
      if (isTransitioning) return;
      isTransitioning = true;
      pointer += 1;
      render(true);
    }

    function prev() {
      if (isTransitioning) return;
      isTransitioning = true;
      pointer -= 1;
      render(true);
    }

    function goTo(realIndex) {
      if (isTransitioning) return;
      const currentReal = ((pointer % total) + total) % total;
      let diff = realIndex - currentReal;
      if (diff > total / 2) diff -= total;
      if (diff < -total / 2) diff += total;
      if (diff === 0) return;
      isTransitioning = true;
      pointer += diff;
      render(true);
    }

    track.addEventListener('transitionend', afterTransition);
    nextBtn.addEventListener('click', next);
    prevBtn.addEventListener('click', prev);

    window.addEventListener('resize', () => {
      track.classList.remove('is-animating');
      render(false);
    });

    // Render pertama kali (tanpa animasi)
    requestAnimationFrame(() => render(false));
  }
});