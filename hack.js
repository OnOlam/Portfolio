/* ============================================ */
// ONOLAM PORTFOLIO - MAIN JAVASCRIPT
// Inspired by onolam.netlify.app
// Version: 1.0
/* ============================================ */

// ============================================ //
// DOM READY
// ============================================ //
document.addEventListener('DOMContentLoaded', () => {
    console.log('%c◈ OnOlam Portfolio Loaded ◈', 'color: #00ff88; font-size: 16px; font-weight: bold;');
    console.log('%cHalimjon Hasanov | Dasturchi & Kiberxavfsizlik', 'color: #00d4ff; font-size: 12px;');

    // Barcha modullarni ishga tushirish
    new OnOlamPortfolio();
});

// ============================================ //
// MAIN PORTFOLIO CLASS
// ============================================ //
class OnOlamPortfolio {
    constructor() {
        // DOM elementlari
        this.sections = document.querySelectorAll('section[id]');
        this.navItems = document.querySelectorAll('.nav-item');
        this.modalOverlay = document.getElementById('modalOverlay');
        this.modalClose = document.querySelector('.modal-close');
        this.modalBody = document.getElementById('modalBody');
        this.notification = document.getElementById('notification');

        // Form elementlari
        this.contactForm = document.getElementById('contactForm');
        this.newsletterForm = document.getElementById('newsletterForm');

        // Skill cards
        this.skillCards = document.querySelectorAll('.skill-card');

        // Stat counter elementlari
        this.statNumbers = document.querySelectorAll('.stat-number[data-target]');
        this.heroStats = document.querySelectorAll('.hero-stat .stat-number');

        // Timeline items for animation
        this.timelineItems = document.querySelectorAll('.timeline-item');

        // Testimonial cards
        this.testimonialCards = document.querySelectorAll('.testimonial-card');

        // Project cards
        this.projectCards = document.querySelectorAll('.project-card');

        // Scroll reveal elementlari
        this.revealElements = document.querySelectorAll(
            '.project-card, .skill-card, .testimonial-card, .stat-card, .timeline-item, .about-facts, .contact-card'
        );

        // Initialize all
        this.init();
    }

    init() {
        this.setupNavigation();
        this.setupScrollObserver();
        this.setupScrollReveal();
        this.setupSkillBars();
        this.setupStatCounters();
        this.setupModal();
        this.setupForms();
        this.setupProjectModalTriggers();
        this.setupHeroStats();
        this.setupParallax();
        this.setupSmoothLinks();

        // Small delay for initial animations
        setTimeout(() => {
            this.checkVisibleElements();
        }, 500);
    }

    // ============================================ //
    // NAVIGATION (Active state + Smooth scroll)
    // ============================================ //
    setupNavigation() {
        this.navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const sectionId = item.getAttribute('data-section');
                const targetSection = document.getElementById(sectionId);

                if (targetSection) {
                    this.updateActiveNav(item);
                    this.smoothScroll(targetSection);
                }
            });
        });
    }

    updateActiveNav(activeItem) {
        this.navItems.forEach(item => item.classList.remove('active'));
        activeItem.classList.add('active');
    }

    smoothScroll(element) {
        const offset = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }

    setupSmoothLinks() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                const href = anchor.getAttribute('href');
                if (href === '#') return;

                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    this.smoothScroll(target);
                }
            });
        });
    }

    // ============================================ //
    // SCROLL OBSERVER (Active nav based on scroll)
    // ============================================ //
    setupScrollObserver() {
        const observerOptions = {
            threshold: 0.3,
            rootMargin: '-60px 0px -60px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const sectionId = entry.target.id;
                    const navItem = document.querySelector(`[data-section="${sectionId}"]`);

                    if (navItem) {
                        this.updateActiveNav(navItem);
                    }
                }
            });
        }, observerOptions);

        this.sections.forEach(section => {
            if (section.id) observer.observe(section);
        });
    }

    // ============================================ //
    // SCROLL REVEAL ANIMATION
    // ============================================ //
    setupScrollReveal() {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '-40px 0px' });

        this.revealElements.forEach(el => {
            el.classList.add('reveal');
            revealObserver.observe(el);
        });
    }

    checkVisibleElements() {
        this.revealElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            const isVisible = rect.top < window.innerHeight - 100;
            if (isVisible) {
                el.classList.add('visible');
            }
        });
    }

    // ============================================ //
    // SKILL BARS (Animate on scroll)
    // ============================================ //
    setupSkillBars() {
        const skillObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const card = entry.target;
                    const level = card.getAttribute('data-level');
                    const fillBar = card.querySelector('.skill-fill');

                    if (fillBar && level) {
                        setTimeout(() => {
                            fillBar.style.width = level + '%';
                        }, 200);
                    }

                    skillObserver.unobserve(card);
                }
            });
        }, { threshold: 0.3 });

        this.skillCards.forEach(card => {
            if (card.getAttribute('data-level')) {
                skillObserver.observe(card);
            }
        });
    }

    // ============================================ //
    // STAT COUNTERS (Animate numbers)
    // ============================================ //
    setupStatCounters() {
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateCounter(entry.target);
                    counterObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        this.statNumbers.forEach(stat => {
            counterObserver.observe(stat);
        });
    }

    animateCounter(element) {
        const target = parseInt(element.getAttribute('data-target'));
        if (isNaN(target)) return;

        let current = 0;
        const increment = Math.ceil(target / 50);
        const duration = 1500;
        const stepTime = duration / (target / increment);

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = current;
            }
        }, stepTime);
    }

    setupHeroStats() {
        const heroObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.heroStats.forEach(stat => {
                        const target = parseInt(stat.getAttribute('data-target'));
                        if (!isNaN(target)) {
                            this.animateCounter(stat);
                        }
                    });
                    heroObserver.disconnect();
                }
            });
        }, { threshold: 0.3 });

        const heroSection = document.getElementById('hero');
        if (heroSection) heroObserver.observe(heroSection);
    }

    // ============================================ //
    // MODAL SYSTEM (For project details)
    // ============================================ //
    setupModal() {
        if (this.modalClose) {
            this.modalClose.addEventListener('click', () => this.closeModal());
        }

        if (this.modalOverlay) {
            this.modalOverlay.addEventListener('click', (e) => {
                if (e.target === this.modalOverlay) this.closeModal();
            });
        }

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.modalOverlay.classList.contains('active')) {
                this.closeModal();
            }
        });
    }

    setupProjectModalTriggers() {
        const modalTriggers = document.querySelectorAll('.modal-trigger');

        modalTriggers.forEach(trigger => {
            trigger.addEventListener('click', (e) => {
                e.preventDefault();
                const projectId = trigger.getAttribute('data-project');
                this.showProjectModal(projectId);
            });
        });

        // Also handle .view-btn inside project cards
        document.querySelectorAll('.project-view-btn').forEach(btn => {
            if (!btn.classList.contains('modal-trigger')) {
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    const card = btn.closest('.project-card');
                    if (card) {
                        const title = card.querySelector('.project-title')?.textContent || 'Loyiha';
                        this.showGenericModal(title);
                    }
                });
            }
        });
    }

    showProjectModal(projectId) {
        let modalContent = '';

        switch (projectId) {
            case 'kitobxona':
                modalContent = `
                    <div class="modal-project">
                        <i class="fas fa-shield-haltered" style="font-size: 3rem; color: var(--neon-green); margin-bottom: 1rem;"></i>
                        <h2>Kitobxona</h2>
                        <p>Kitobxona Platformasi foydalanuvchilarga kiberxavfsizlik resurslarini taqdim etadi. Foydalanuvchilar kiberxavfsizlik bo'yicha kitoblar, maqolalar, va o'quv materiallarini topishlari mumkin. Platforma foydalanuvchilarga o'z bilimlarini oshirish va kiberxavfsizlik sohasida yangiliklardan xabardor bo'lish imkonini beradi.</p>
                        <div class="project-details">
                            <h4>♻️ Versiya:</h4>
                            <ul>
                                <li>v1.0.0</li>
                            </ul>
                            <p>Hozirda v1.0.0 versiyasida, OnOlam Platformasi bilan integratsiya jarayonlari ketmoqda.</p>
                            <h4>⚙️ Texnologiyalar</h4>
                            <ul>
                                <li>HTML5</li>
                                <li>CSS3</li>
                                <li>JavaScript</li>
                                <li>Python / Flask</li>
                                <li>SQL / PostgreSQL</li>
                            </ul>
                            <h4>✨ Xususiyatlar</h4>
                            <ul>
                                <li>Kitoblar</li>
                                <li>Maqolalar</li>
                                <li>O'quv materiallar</li>
                            </ul>
                            <a href="https://github.com/OnOlam/Donishgoh/tree/main/Kutubxona" target="_blank" class="modal-link">GitHub Repository →</a>
                        </div>
                    </div>
                `;
                break;

            case 'donishgoh':
                modalContent = `
                    <div class="modal-project">
                        <i class="fas fa-university" style="font-size: 3rem; color: var(--neon-cyan); margin-bottom: 1rem;"></i>
                        <h2>Donishgoh Platformasi</h2>
                        <p>Talabalar va o‘qituvchilar uchun akademik boshqaruv tizimi. Bu mening birinchi yaratgan Web Platformam bo‘lib, o‘quv jarayonini soddalashtirishga qaratilgan. Foydalanuvchi tajribasini birinchi o‘ringa qo‘ygan holda qurilgan.</p>
                        <div class="project-details">
                            <h4>♻️ Versiya:</h4>
                            <ul>
                                <li>v4.5.0</li>
                            </ul>
                            <h4>⚙️ Texnologiyalar</h4>
                            <ul>
                                <li>HTML5</li>
                                <li>CSS3</li>
                                <li>JavaScript</li>
                                <li>Python / Flask</li>
                                <li>SQL / SQLite</li>
                            </ul>
                            <h4>✨ Xususiyatlar</h4>
                            <ul>
                                <li>Talabalar ro‘yxati</li>
                                <li>Baholar tizimi</li>
                                <li>Dars jadvali</li>
                            </ul>
                            <a href="https://github.com/OnOlam/Birinchi_loiha/tree/main/Praekt/donishgoh_tizimi" target="_blank" class="modal-link">GitHub Repository →</a>
                        </div>
                    </div>
                `;
                break;

            case 'davomot':
                modalContent = `
                    <div class="modal-project">
                        <i class="fas fa-university" style="font-size: 3rem; color: var(--neon-cyan); margin-bottom: 1rem;"></i>
                        <h2>Davomot Platformasi</h2>
                        <p>Talabalar uchun davomot platformasi. Real vaqt rejimida ishlaydi shu hususiyati tufayliy mening birinchi sotilgan loyiham bo'lib qoldi. Loiha maqsadi talabalar davomotini raqamlashtirishga qaratilgan.
                        <div class="project-details">
                            <h4>♻️ Versiya:</h4>
                            <ul>
                                <li>v2.0.0</li>
                            </ul>
                            <h4>⚙️ Texnologiyalar</h4>
                            <ul>
                                <li>HTML5</li>
                                <li>CSS3</li>
                                <li>JavaScript</li>
                                <li>Python / Flask</li>
                                <li>SQL / SQLite</li>
                            </ul>
                            <h4>✨ Xususiyatlar</h4>
                            <ul>
                                <li>Real vaqt rejimida ishlaydi</li>
                                <li>Avtonom hisoblash hususiyati</li>
                                <li>Excel fayl ko'rinishida yuklash imkoniyati</li>
                            </ul>
                            <a href="https://github.com/OnOlam/Ikkinchi-Zakas/tree/main/Alijon_2" target="_blank" class="modal-link">GitHub Repository →</a>
                        </div>
                    </div>
                `;
                break;

            case 'python':
                modalContent = `
                    <div class="modal-project">
                        <i class="fas fa-university" style="font-size: 3rem; color: var(--neon-cyan); margin-bottom: 1rem;"></i>
                        <h2>Python O'rganish Platformasi</h2>
                        <p>Python dasturlash tilini o'rgatuvchi Web Platforma. Platforma faqatgina Python dasturlash tilini chuqur o'rganishga qaratilgan shu jumladan amaliy hamda nazariy mashqlar ham keltirilgan.</p>
                        <div class="project-details">
                            <h4>♻️ Versiya:</h4>
                            <ul>
                                <li>v0.1.0</li>
                            </ul>
                            <h4>⚙️ Texnologiyalar</h4>
                            <ul>
                                <li>HTML5</li>
                                <li>CSS3</li>
                                <li>JavaScript</li>
                                <li>Python / Flask</li>
                                <li>SQL / SQLite</li>
                            </ul>
                            <h4>✨ Xususiyatlar</h4>
                            <ul>
                                <li>Python dasturlash asoslari</li>
                                <li>Amaliy mashqlar</li>
                                <li>Nazariy tushunchalar</li>
                            </ul>
                            <a href="https://github.com/OnOlam/Talim/tree/main/Dars" target="_blank" class="modal-link">GitHub Repository →</a>
                        </div>
                    </div>
                `;
                break;    

            case 'telefon':
                modalContent = `
                    <div class="modal-project">
                        <i class="fas fa-mobile-alt" style="font-size: 3rem; color: var(--neon-cyan); margin-bottom: 1rem;"></i>
                        <h2>Kampyutersiz Dasturlashni O'rganing</h2>
                        <p>Oddiy Telefon yordamida Dasturlash hamda Kiberhafsizlikni o'rganish platformasi. Bu platforma ayniqsa kompyuterga ega bo'lmagan foydalanuvchilar uchun mo'ljallangan bo'lib, ular oddiy telefonlaridan foydalanib dasturlash va kiberxavfsizlikни o'rganishlari mumkin.</p>
                        <div class="project-details">
                            <h4>♻️ Versiya:</h4>
                            <ul>
                                <li>v0.1.0</li>
                            </ul>
                            <h4>⚙️ Texnologiyalar</h4>
                            <ul>
                                <li>HTML5</li>
                                <li>CSS3</li>
                                <li>JavaScript</li>
                            </ul>
                            <h4>✨ Xususiyatlar</h4>
                            <ul>
                                <li>Kampyutersiz o'rganish</li>
                                <li>Kiberhafsizlik</li>
                                <li>Dasturlash asoslari</li>
                            </ul>
                            <a href="https://github.com/OnOlam/Talim/tree/main/Kurs" target="_blank" class="modal-link">GitHub Repository →</a>
                        </div>
                    </div>
                `;
                break;

            default:
                modalContent = `
                    <div class="modal-project">
                        <i class="fas fa-rocket" style="font-size: 3rem; color: var(--neon-green); margin-bottom: 1rem;"></i>
                        <h2>OnOlam Platform</h2>
                        <p>Kiberxavfsizlik bo‘yicha to‘liq ta'lim platformasi</p>
                        <div class="project-details">
                            <p>2024-yildan beri rivojlantirilayotgan asosiy loyiha.</p>
                            <a href="https://onolam.netlify.app" target="_blank" class="modal-link">Platformaga o‘tish →</a>
                        </div>
                    </div>
                `;
        }

        if (this.modalBody) {
            this.modalBody.innerHTML = modalContent;
        }
        this.modalOverlay.classList.add('active');
    }

    showGenericModal(title) {
        const modalContent = `
            <div class="modal-project">
                <i class="fas fa-code" style="font-size: 3rem; color: var(--neon-green); margin-bottom: 1rem;"></i>
                <h2>${title}</h2>
                <div class="project-details">
                    <p>Batafsil ma'lumot uchun GitHub profilimga tashrif buyuring.</p>
                    <a href="https://github.com/OnOlam" target="_blank" class="modal-link">GitHub →</a>
                </div>
            </div>
        `;

        if (this.modalBody) {
            this.modalBody.innerHTML = modalContent;
        }
        this.modalOverlay.classList.add('active');
    }

    closeModal() {
        this.modalOverlay.classList.remove('active');
        if (this.modalBody) {
            this.modalBody.innerHTML = '';
        }
    }

    // ============================================ //
    // FORMS (Contact & Newsletter)
    // ============================================ //
    setupForms() {
        if (this.contactForm) {
            this.contactForm.addEventListener('submit', (e) => this.handleContactSubmit(e));
        }

        if (this.newsletterForm) {
            this.newsletterForm.addEventListener('submit', (e) => this.handleNewsletterSubmit(e));
        }
    }

    handleContactSubmit(e) {
        e.preventDefault();

        const name = document.getElementById('contactName')?.value.trim();
        const message = document.getElementById('contactMessage')?.value.trim();
        const platform = document.querySelector('input[name="platform"]:checked')?.value;

        if (!name || !message) {
            this.showNotification('Iltimos, ism va xabarni to‘ldiring!', 'error');
            return;
        }

        // Telegram or Instagram link
        let contactUrl = '';
        let platformName = '';

        if (platform === 'telegram') {
            contactUrl = 'https://t.me/onolam_platform';
            platformName = 'Telegram';
        } else {
            contactUrl = 'https://instagram.com/termux15_25';
            platformName = 'Instagram';
        }

        // Prepare message for user
        const userMessage = `👤 Ism: ${name}\n💬 Xabar: ${message}\n📱 Platforma: ${platformName}`;

        // Open contact link
        window.open(contactUrl, '_blank');

        // Show confirmation
        this.showNotification(`Xabar ${platformName} orqali yuborildi! Men sizga tez orada javob beraman. ✅`, 'success');

        // Clear form
        this.contactForm.reset();

        // Save to localStorage for demo
        const messages = JSON.parse(localStorage.getItem('onolam_messages') || '[]');
        messages.push({
            name: name,
            message: message,
            platform: platform,
            date: new Date().toISOString()
        });
        localStorage.setItem('onolam_messages', JSON.stringify(messages));
    }

    handleNewsletterSubmit(e) {
        e.preventDefault();

        const emailInput = this.newsletterForm.querySelector('input[type="email"]');
        const email = emailInput?.value.trim();

        if (!email) {
            this.showNotification('Iltimos, email manzilingizni kiriting!', 'error');
            return;
        }

        if (!this.isValidEmail(email)) {
            this.showNotification('Email manzil noto‘g‘ri formatda!', 'error');
            return;
        }

        // Save to localStorage
        const subscribers = JSON.parse(localStorage.getItem('onolam_subscribers') || '[]');
        if (!subscribers.includes(email)) {
            subscribers.push(email);
            localStorage.setItem('onolam_subscribers', JSON.stringify(subscribers));
        }

        this.showNotification('Obuna bo‘ldingiz! Yangiliklarni kuzatib boring. 📧', 'success');
        this.newsletterForm.reset();
    }

    isValidEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    // ============================================ //
    // NOTIFICATION SYSTEM
    // ============================================ //
    showNotification(message, type = 'success') {
        const notif = this.notification;
        if (!notif) return;

        notif.textContent = message;
        notif.className = `notification ${type}`;
        notif.classList.add('show');

        setTimeout(() => {
            notif.classList.remove('show');
        }, 3500);
    }

    // ============================================ //
    // PARALLAX EFFECT
    // ============================================ //
    setupParallax() {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const heroVisual = document.querySelector('.hero-visual');

            if (heroVisual && window.innerWidth > 768) {
                heroVisual.style.transform = `translateY(${scrolled * 0.15}px)`;
            }

            const geometricShapes = document.querySelectorAll('.geometric-shape');
            geometricShapes.forEach((shape, index) => {
                const speed = 0.1 + (index * 0.05);
                shape.style.transform = `translateY(${scrolled * speed}px)`;
            });
        });
    }

    // ============================================ //
    // TIMELINE ANIMATION
    // ============================================ //
    animateTimeline() {
        const timelineObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate');
                    timelineObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });

        this.timelineItems.forEach(item => {
            timelineObserver.observe(item);
        });
    }

    // ============================================ //
    // PROJECT CARD HOVER EFFECT
    // ============================================ //
    setupProjectCards() {
        this.projectCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                const img = card.querySelector('.project-image img');
                if (img) {
                    img.style.transform = 'scale(1.05)';
                }
            });

            card.addEventListener('mouseleave', () => {
                const img = card.querySelector('.project-image img');
                if (img) {
                    img.style.transform = 'scale(1)';
                }
            });
        });
    }
}

// ============================================ //
// ADDITIONAL CSS STYLES FOR MODAL
// ============================================ //
const modalStyles = document.createElement('style');
modalStyles.textContent = `
    .modal-project {
        text-align: left;
    }
    
    .modal-project h2 {
        font-size: 1.8rem;
        margin-bottom: 0.5rem;
        background: linear-gradient(135deg, #00ff88, #00d4ff);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
    }
    
    .modal-project p {
        color: var(--text-secondary);
        margin-bottom: 1rem;
    }
    
    .project-details {
        margin: 1.5rem 0;
        padding: 1rem;
        background: var(--bg-tertiary);
        border-radius: 12px;
        border-left: 3px solid #00ff88;
    }
    
    .project-details h4 {
        color: #00ff88;
        margin-bottom: 0.5rem;
        margin-top: 1rem;
        font-size: 0.9rem;
    }
    
    .project-details h4:first-child {
        margin-top: 0;
    }
    
    .project-details ul {
        list-style: none;
        padding-left: 0;
    }
    
    .project-details li {
        color: var(--text-tertiary);
        padding: 0.3rem 0;
        padding-left: 1.2rem;
        position: relative;
    }
    
    .project-details li::before {
        content: '▹';
        position: absolute;
        left: 0;
        color: #00d4ff;
    }
    
    .modal-link {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        color: #00ff88;
        text-decoration: none;
        margin-top: 0.5rem;
        transition: gap 0.3s;
    }
    
    .modal-link:hover {
        gap: 0.8rem;
    }
    
    .reveal {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.8s ease, transform 0.8s ease;
    }
    
    .reveal.visible {
        opacity: 1;
        transform: translateY(0);
    }
    
    .timeline-item {
        opacity: 0;
        transform: translateX(-20px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }
    
    .timeline-item.animate {
        opacity: 1;
        transform: translateX(0);
    }
    
    .timeline-item:nth-child(even) {
        transform: translateX(20px);
    }
    
    .timeline-item:nth-child(even).animate {
        transform: translateX(0);
    }
`;
document.head.appendChild(modalStyles);

// ============================================ //
// WINDOW LOAD EVENT
// ============================================ //
window.addEventListener('load', () => {
    const perfData = window.performance.timing;
    const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
    console.log(`%c⚡ Sahifa yuklandi: ${pageLoadTime}ms`, 'color: #00ff88; font-family: monospace;');

    // Add active class to first nav item by default
    const firstNavItem = document.querySelector('.nav-item');
    if (firstNavItem && window.scrollY < 100) {
        firstNavItem.classList.add('active');
    }
});

// ============================================ //
// PREVENT SCROLL WHEN MODAL IS OPEN
// ============================================ //
const modalOverlay = document.getElementById('modalOverlay');
if (modalOverlay) {
    const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.attributeName === 'class') {
                if (modalOverlay.classList.contains('active')) {
                    document.body.style.overflow = 'hidden';
                } else {
                    document.body.style.overflow = '';
                }
            }
        });
    });
    observer.observe(modalOverlay, { attributes: true });
}

// ============================================ //
// EXPORT CONFIG (For debugging)
// ============================================ //
window.OnOlamConfig = {
    version: '1.6',
    author: 'Halimjon Hasanov',
    brand: 'OnOlam',
    platform: 'https://onolam.netlify.app',
    features: {
        sideNavigation: true,
        parallaxEffects: true,
        smoothScroll: true,
        skillBars: true,
        statCounters: true,
        modalProjectView: true
    }
};

console.log('%c◈ OnOlam Portfolio v1.0 ◈', 'color: #00ff88; font-size: 14px; font-weight: bold;');
console.log('%cPlatforma: https://onolam.netlify.app', 'color: #00d4ff; font-size: 12px;');