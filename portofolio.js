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

    // Berapa card yang tampil "aktif" (tidak blur) sesuai lebar layar
    function getVisibleCount() {
      const w = window.innerWidth;
      if (w >= 2560) return Math.min(4, total);
      if (w >= 1920) return Math.min(3, total);
      if (w >= 760) return Math.min(2, total);
      return 1;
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
    let visibleCount = getVisibleCount();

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

    // FIX #1: pakai offsetWidth, bukan getBoundingClientRect().width.
    // getBoundingClientRect() ikut kena efek `transform: scale(...)` dari
    // class .project-card (default) vs .project-card.is-active, jadi
    // hasil ukurnya berubah-ubah tergantung card itu lagi "blur" atau
    // "aktif". offsetWidth adalah ukuran layout asli, tidak terpengaruh
    // transform, sehingga step selalu konsisten.
    function cardStep() {
      const card = extendedCards[0];
      const gap = parseFloat(getComputedStyle(track).gap) || 0;
      return card.offsetWidth + gap;
    }

    function render(animate) {
      visibleCount = getVisibleCount();
      const step = cardStep();
      const gap = parseFloat(getComputedStyle(track).gap) || 0;

      // posisikan supaya 1 card sebelum pointer nempel di kiri viewport (peek)
      const offset = (pointer - 1) * step;

      track.classList.toggle('is-animating', animate);
      track.style.transform = `translateX(-${offset}px)`;

      // set lebar viewport supaya pas: peek-kiri + N aktif + peek-kanan
      // tapi jangan pernah lebih lebar dari ruang yang tersedia (hindari overflow)
      const desiredWidth = step * (visibleCount + 2) - gap;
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

    // FIX #2: transitionend itu bubbling. Setiap .project-card juga punya
    // transition sendiri (opacity/transform/filter) yang ikut terpicu saat
    // is-active berubah, dan event-nya menggelembung (bubble) sampai ke
    // `track`. Tanpa filter ini, afterTransition() jalan berkali-kali per
    // klik, bikin pointer "meloncat" salah dan carousel terlihat patah.
    // Solusinya: hanya proses event yang datang dari track sendiri dan
    // propertinya transform.
    function afterTransition(e) {
      if (e.target !== track || e.propertyName !== 'transform') return;

      // Kalau pointer udah nyampe salinan kanan/kiri, loncat diam-diam ke salinan tengah.
      // PENTING: paksa reflow (track.offsetHeight) setelah class transisi dilepas,
      // biar browser beneran "lupa" transition sebelum posisi diloncatkan —
      // kalau nggak, loncatan ini ikut keanimasi dan carousel keliatan patah/glitch.
      if (pointer >= total * 2) {
        pointer -= total;
        track.classList.remove('is-animating');
        void track.offsetHeight; // force reflow
        render(false);
      } else if (pointer < total) {
        pointer += total;
        track.classList.remove('is-animating');
        void track.offsetHeight; // force reflow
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
      // ambil arah terpendek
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