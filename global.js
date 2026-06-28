// global.js — Café Lumina Premium Experience

document.addEventListener('DOMContentLoaded', () => {

    // === 1. CUSTOM CURSOR ===
    const dot = document.createElement('div');
    const ring = document.createElement('div');
    dot.className = 'cursor-dot';
    ring.className = 'cursor-ring';
    document.body.appendChild(dot);
    document.body.appendChild(ring);

    let mouseX = 0, mouseY = 0;
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX; mouseY = e.clientY;
        dot.style.left = mouseX + 'px';
        dot.style.top = mouseY + 'px';
    });
    // Ring follows with lag
    let rx = 0, ry = 0;
    function animRing() {
        rx += (mouseX - rx) * 0.12;
        ry += (mouseY - ry) * 0.12;
        ring.style.left = rx + 'px';
        ring.style.top = ry + 'px';
        requestAnimationFrame(animRing);
    }
    animRing();

    // === 2. REVEAL ON SCROLL ===
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => observer.observe(el));

    // === 3. STICKY NAV SCROLL STATE ===
    const nav = document.querySelector('.glass-nav');
    if (nav) {
        window.addEventListener('scroll', () => {
            nav.classList.toggle('scrolled', window.scrollY > 60);
        });
    }

    // === 4. PARALLAX HERO ===
    const parallaxBg = document.querySelector('.parallax-bg');
    if (parallaxBg) {
        window.addEventListener('scroll', () => {
            const scrollY = window.scrollY;
            parallaxBg.style.transform = `translateY(${scrollY * 0.35}px)`;
        }, { passive: true });
    }

    // === 5. MOBILE MENU ===
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const closeBtn = document.getElementById('close-menu');
    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => mobileMenu.classList.add('open'));
        closeBtn?.addEventListener('click', () => mobileMenu.classList.remove('open'));
    }

    // === 6. PAGE TRANSITION (on nav link clicks) ===
    const transition = document.getElementById('page-transition');
    if (transition) {
        document.querySelectorAll('a[href]').forEach(link => {
            const href = link.getAttribute('href');
            if (!href.startsWith('#') && !href.startsWith('http') && !href.startsWith('mailto') && href.endsWith('.html')) {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    transition.classList.add('entering');
                    setTimeout(() => { window.location.href = href; }, 600);
                });
            }
        });
        // On load, slide out
        setTimeout(() => {
            transition.style.animation = 'slideDown 0.6s cubic-bezier(0.76, 0, 0.24, 1) forwards';
        }, 100);
    }

    // === 7. COUNTER ANIMATION ===
    const counters = document.querySelectorAll('[data-count]');
    const countObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.dataset.count);
                let current = 0;
                const step = target / 60;
                const timer = setInterval(() => {
                    current += step;
                    if (current >= target) { current = target; clearInterval(timer); }
                    el.textContent = Math.floor(current);
                }, 20);
                countObserver.unobserve(el);
            }
        });
    }, { threshold: 0.5 });
    counters.forEach(el => countObserver.observe(el));

});
