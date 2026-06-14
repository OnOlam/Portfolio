'use strict';

/* ================================================ */
/* PROJECT MODAL DATA                               */
/* ================================================ */
const PROJECTS = {
  kitobxona: {
    title: 'Kitobxona',
    image: 'kutubhona.png',
    badge: '',
    cat: 'Kitobxona · Kiberxavfsizlik resurslari',
    date: '2024 — v1.0.0',
    desc: "Kiberxavfsizlik resurslarini taqdim etuvchi platforma. Foydalanuvchilar kitoblar, maqolalar va o'quv materiallarini topishi mumkin. OnOlam platformasi bilan integratsiya jarayoni davom etmoqda.",
    techs: ['HTML5', 'CSS3', 'JavaScript', 'Flask', 'PostgreSQL'],
    github: 'https://github.com/OnOlam/Donishgoh/tree/main/Kutubxona',
    demo: null,
  },
  donishgoh: {
    title: 'Donishgoh',
    image: 'donishgoh.png',
    badge: '⭐ ILK LOYIHA',
    cat: 'Donishgoh · Akademik boshqaruv platformasi',
    date: '2024 — v4.5.0',
    desc: "Talabalar va o'qituvchilar uchun sodda va qulay akademik boshqaruv platformasi. Mening birinchi yaratgan veb platformam — o'quv jarayonini soddalashtirishga qaratilgan. Real muhitda test qilingan va mijozga topshirilgan.",
    techs: ['HTML5', 'CSS3', 'JavaScript', 'Flask', 'SQLite'],
    github: 'https://github.com/OnOlam/Birinchi_loiha/tree/main/Praekt/donishgoh_tizimi',
    demo: null,
  },
  davomot: {
    title: 'Davomot',
    image: 'davomot.png',
    badge: '⭐ BIRINCHI SOTILGAN',
    cat: 'Davomot · Real-time talabalar platformasi',
    date: '2025 — v2.0.0',
    desc: "Talabalar uchun davomot platformasi. Real vaqt rejimida ishlaydi — aynan shu xususiyati tufayli mening birinchi sotilgan loyiham bo'lib qoldi. Guruh bo'yicha hisobotlar, statistika va real-time yangilanishlar mavjud.",
    techs: ['HTML5', 'CSS3', 'JavaScript', 'Flask', 'SQLite'],
    github: 'https://github.com/OnOlam/Ikkinchi-Zakas/tree/main/Alijon_2',
    demo: null,
  },
  python: {
    title: "Python O'rganish Platformasi",
    image: 'python.png',
    badge: '',
    cat: "Python · Ta'lim Platformasi",
    date: '2025 — v0.1.0',
    desc: "Python dasturlash tilini o'rgatuvchi veb platforma. Faqatgina Python ni chuqur o'rganishga qaratilgan — amaliy hamda nazariy mashqlar bilan. 0 dan professional darajagacha.",
    techs: ['HTML5', 'CSS3', 'JavaScript', 'Flask', 'SQLite'],
    github: 'https://github.com/OnOlam/Talim/tree/main/Dars',
    demo: null,
  },
  telefon: {
    title: "Kompyutersiz Dasturlashni O'rganing",
    image: 'telefon.png',
    badge: '',
    cat: "Telefon · Ta'lim Platformasi",
    date: '2025 — v0.1.0',
    desc: "Oddiy telefon yordamida dasturlash hamda kiberxavfsizlikni o'rganish platformasi. Kompyuterga ega bo'lmagan foydalanuvchilar uchun maxsus mo'ljallangan.",
    techs: ['HTML5', 'CSS3', 'JavaScript'],
    github: 'https://github.com/OnOlam/Talim/tree/main/Kurs',
    demo: null,
  },
};

/* ================================================ */
/* PORTFOLIO APP                                    */
/* ================================================ */
class Portfolio {
  constructor() { this.init(); }

  init() {
    this.nav();
    this.burger();
    this.reveal();
    this.counters();
    this.skillBars();
    this.timeline();
    this.cards();
    this.filters();
    this.modal();
    this.smoothScroll();
  }

  /* ---- ACTIVE NAV — side + drawer ---- */
  nav() {
    const sections = document.querySelectorAll('section[id]');
    const sideItems = document.querySelectorAll('.nav-item[data-section]');
    const drawerItems = document.querySelectorAll('.drawer-item[data-section]');
    if (!sections.length) return;

    const setActive = (id) => {
      sideItems.forEach(n => n.classList.remove('active'));
      drawerItems.forEach(n => n.classList.remove('active'));
      const s = document.querySelector(`.nav-item[data-section="${id}"]`);
      const d = document.querySelector(`.drawer-item[data-section="${id}"]`);
      if (s) s.classList.add('active');
      if (d) d.classList.add('active');
    };

    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: '-40% 0px -40% 0px' });

    sections.forEach(s => io.observe(s));
    setActive('hero');
  }

  /* ---- BURGER MENU ---- */
  burger() {
    const btn = document.getElementById('burgerBtn');
    const drawer = document.getElementById('mobileDrawer');
    const overlay = document.getElementById('drawerOverlay');
    if (!btn || !drawer || !overlay) return;

    const openDrawer = () => {
      btn.classList.add('open');
      drawer.classList.add('open');
      overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    };

    const closeDrawer = () => {
      btn.classList.remove('open');
      drawer.classList.remove('open');
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    };

    btn.addEventListener('click', () => {
      drawer.classList.contains('open') ? closeDrawer() : openDrawer();
    });

    overlay.addEventListener('click', closeDrawer);

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeDrawer();
    });

    // Drawer ichidagi linklarni bosish — yopadi
    document.querySelectorAll('.drawer-item, .drawer-cta').forEach(el => {
      el.addEventListener('click', closeDrawer);
    });
  }

  /* ---- SCROLL REVEAL ---- */
  reveal() {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    els.forEach(el => io.observe(el));
  }

  /* ---- COUNTERS ---- */
  counters() {
    const els = document.querySelectorAll('.stat-number[data-target]');
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { this._count(e.target); io.unobserve(e.target); }
      });
    }, { threshold: 0.4 });
    els.forEach(el => io.observe(el));
  }

  _count(el) {
    const target = +el.dataset.target;
    const step = target / (1400 / 16);
    let cur = 0;
    const t = setInterval(() => {
      cur += step;
      if (cur >= target) { el.textContent = target; clearInterval(t); }
      else el.textContent = Math.floor(cur);
    }, 16);
  }

  /* ---- SKILL BARS ---- */
  skillBars() {
    const cards = document.querySelectorAll('.skill-card[data-level]');
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const fill = e.target.querySelector('.skill-fill');
          if (fill) setTimeout(() => { fill.style.width = e.target.dataset.level + '%'; }, 200);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.25 });
    cards.forEach(c => io.observe(c));
  }

  /* ---- ZIGZAG TIMELINE ---- */
  timeline() {
    const items = document.querySelectorAll('.tl-item');
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const idx = Array.from(items).indexOf(e.target);
          setTimeout(() => e.target.classList.add('animate'), idx * 90);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });
    items.forEach(i => io.observe(i));
  }

  /* ----- PROJECT CARDS hover glow ----- */
  cards() {
    document.querySelectorAll('.project-card').forEach(card => {
      card.addEventListener('mouseenter', () => {
        card.style.boxShadow = '0 20px 60px rgba(0, 255, 136, 0.12)';
      });
      card.addEventListener('mouseleave', () => {
        card.style.boxShadow = '';
      });
    });
  }

  /* ---- PROJECT FILTERS ---- */
  filters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.projects-grid .project-card');

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // Active state
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter;

        cards.forEach(card => {
          const categories = card.dataset.category || '';
          const show = filter === 'all' || categories.includes(filter);
          card.style.display = show ? '' : 'none';
          if (show) {
            card.style.animation = 'none';
            card.offsetHeight; // reflow
            card.style.animation = '';
          }
        });
      });
    });
  }

  /* ---- MODAL ---- */
  modal() {
    const overlay = document.getElementById('modalOverlay');
    const body = document.getElementById('modalBody');
    const close = document.querySelector('.modal-close');
    if (!overlay) return;

    document.querySelectorAll('.modal-trigger').forEach(t => {
      t.addEventListener('click', e => {
        e.preventDefault();
        const d = PROJECTS[t.dataset.project];
        if (!d) return;
        body.innerHTML = this._modalHTML(d);
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
      });
    });

    const closeModal = () => {
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    };

    if (close) close.addEventListener('click', closeModal);
    overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
  }

  _modalHTML(d) {
    const fb = `https://placehold.co/580x330/1a1f2e/00ff88?text=${encodeURIComponent(d.title)}`;
    const techs = d.techs.map(t =>
      `<span style="font-size:.6rem;font-family:var(--mono);padding:.15rem .5rem;background:var(--bg-2);border-radius:50px;color:var(--t1)">${t}</span>`
    ).join('');
    const badge = d.badge
      ? `<div style="display:inline-block;background:var(--green);color:var(--bg-0);font-size:.54rem;font-family:var(--mono);font-weight:700;padding:.12rem .62rem;border-radius:50px;margin-bottom:.65rem">${d.badge}</div>`
      : '';
    const demo = d.demo
      ? `<a href="${d.demo}" target="_blank" style="display:inline-flex;align-items:center;gap:.4rem;padding:.52rem 1.05rem;background:var(--grad);color:var(--bg-0);border-radius:50px;font-family:var(--mono);font-size:.72rem;font-weight:700"><i class="fas fa-external-link-alt"></i> Live Demo</a>`
      : '';
    const gh = d.github
      ? `<a href="${d.github}" target="_blank" style="display:inline-flex;align-items:center;gap:.38rem;font-family:var(--mono);font-size:.7rem;color:var(--green)"><i class="fab fa-github"></i> GitHub'da ko'rish</a>`
      : '';

    return `
      <img src="${d.image}" alt="${d.title}"
        style="width:100%;border-radius:12px;margin-bottom:1.2rem;aspect-ratio:16/9;object-fit:cover;display:block"
        onerror="this.src='${fb}'">
      ${badge}
      <div style="font-size:.6rem;color:var(--cyan);font-family:var(--mono);margin-bottom:.28rem">
        <i class="fas fa-folder"></i> ${d.cat}
      </div>
      <h2 style="font-size:1.35rem;margin-bottom:.22rem;line-height:1.25">${d.title}</h2>
      <div style="font-size:.6rem;color:var(--t2);font-family:var(--mono);margin-bottom:.85rem">
        <i class="fas fa-calendar-alt"></i> ${d.date}
      </div>
      <p style="color:var(--t1);font-size:.84rem;line-height:1.7;margin-bottom:1rem">${d.desc}</p>
      <div style="display:flex;flex-wrap:wrap;gap:.28rem;margin-bottom:1.2rem">${techs}</div>
      <div style="display:flex;align-items:center;gap:.85rem;flex-wrap:wrap">${demo}${gh}</div>`;
  }

  /* ---- SMOOTH SCROLL ---- */
  smoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', e => {
        const target = document.querySelector(a.getAttribute('href'));
        if (!target) return;
        e.preventDefault();
        // mobile top bar balandligi hisobga olinadi
        const offset = window.innerWidth <= 768 ? 56 : 0;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      });
    });
  }
}

/* ---- BOOT ---- */
document.addEventListener('DOMContentLoaded', () => new Portfolio());
