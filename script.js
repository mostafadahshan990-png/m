/* ============ SAF AHATI - MAIN SCRIPT ============ */

// Dynamic year in footer
document.getElementById('year').textContent = new Date().getFullYear();

/* ---- Mobile menu ---- */
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
const menuIcon = menuToggle.querySelector('i');

menuToggle.addEventListener('click', () => {
  const opened = mobileMenu.classList.toggle('open');
  menuIcon.className = opened ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
});

// Close menu when a link is clicked
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    menuIcon.className = 'fa-solid fa-bars';
  });
});

/* ---- Sticky header shadow on scroll ---- */
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 25);
});

/* ---- Animated counters ---- */
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = +el.dataset.count;
    const duration = 1400;
    const start = performance.now();

    const tick = now => {
      const progress = Math.min((now - start) / duration, 1);
      el.textContent = Math.floor(progress * target);
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = target;
    };
    requestAnimationFrame(tick);
    counterObserver.unobserve(el);
  });
}, { threshold: 0.5 });

document.querySelectorAll('.counter').forEach(c => counterObserver.observe(c));

/* ---- Portfolio filters ---- */
const filterBtns = document.querySelectorAll('.filter-btn');
const workCards = document.querySelectorAll('.work-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    workCards.forEach(card => {
      const show = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('hide', !show);
    });
  });
});

/* ---- Pricing currency toggle (EGP / SAR) ---- */
const currencyBtns = document.querySelectorAll('.currency-btn');
const priceAmount = document.getElementById('priceAmount');
const priceLabel = document.getElementById('priceLabel');
const oldPrice = document.getElementById('oldPrice');

currencyBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    currencyBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    priceAmount.textContent = btn.dataset.price;
    priceLabel.textContent = btn.dataset.label;
    oldPrice.textContent = btn.dataset.label === 'EGP' ? '1,200 EGP' : '110 SAR';

    // Small pop animation on price change
    if (window.gsap) {
      gsap.fromTo(priceAmount, { scale: 0.85, opacity: 0.4 }, { scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(2)' });
    }
  });
});

/* ---- FAQ accordion ---- */
document.querySelectorAll('.faq-item').forEach(item => {
  const btn = item.querySelector('.faq-q');
  const answer = item.querySelector('.faq-a');

  btn.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');

    // Close all others
    document.querySelectorAll('.faq-item.open').forEach(other => {
      other.classList.remove('open');
      other.querySelector('.faq-a').style.maxHeight = null;
    });

    // Open clicked one
    if (!isOpen) {
      item.classList.add('open');
      answer.style.maxHeight = answer.scrollHeight + 'px';
    }
  });
});

/* ---- Testimonials Swiper ---- */
if (window.Swiper) {
  new Swiper('.testimonialSwiper', {
    slidesPerView: 1,
    spaceBetween: 24,
    loop: true,
    autoplay: { delay: 4000, disableOnInteraction: false },
    pagination: { el: '.swiper-pagination', clickable: true }
  });
}

/* ---- GSAP scroll animations ---- */
if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);

  gsap.utils.toArray('.reveal').forEach(el => {
    gsap.from(el, {
      y: 45,
      opacity: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        once: true
      }
    });
  });
}