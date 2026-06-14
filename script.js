/* ============================================
   FERRARI SF90 XX STRADALE — INTERACTIONS
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ── Loader ──
    const loader = document.getElementById('loader');
    const loaderFill = document.querySelector('.loader-bar-fill');
    let progress = 0;
    
    const loaderInterval = setInterval(() => {
        progress += Math.random() * 15 + 5;
        if (progress >= 100) {
            progress = 100;
            clearInterval(loaderInterval);
            setTimeout(() => {
                loader.classList.add('hidden');
                document.body.style.overflow = '';
                initAnimations();
            }, 400);
        }
        loaderFill.style.width = progress + '%';
    }, 200);

    document.body.style.overflow = 'hidden';

    // ── Cursor Glow ──
    const cursorGlow = document.getElementById('cursor-glow');
    let mouseX = 0, mouseY = 0;
    let glowX = 0, glowY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function updateCursor() {
        glowX += (mouseX - glowX) * 0.08;
        glowY += (mouseY - glowY) * 0.08;
        cursorGlow.style.left = glowX + 'px';
        cursorGlow.style.top = glowY + 'px';
        requestAnimationFrame(updateCursor);
    }
    updateCursor();

    // ── Navigation ──
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const navToggle = document.getElementById('navToggle');
    const mobileNav = document.getElementById('mobileNav');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    // Scroll-based nav styling
    window.addEventListener('scroll', () => {
        if (window.scrollY > 80) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        updateActiveNav();
    });

    // Active nav link based on scroll position
    function updateActiveNav() {
        const sections = document.querySelectorAll('.section');
        let current = '';
        
        sections.forEach(section => {
            const top = section.offsetTop - 200;
            if (window.scrollY >= top) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.dataset.section === current) {
                link.classList.add('active');
            }
        });
    }

    // Mobile nav toggle
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        mobileNav.classList.toggle('active');
        document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
    });

    // Close mobile nav on link click
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            mobileNav.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Smooth scroll for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = 80;
                const position = target.offsetTop - offset;
                window.scrollTo({ top: position, behavior: 'smooth' });
            }
        });
    });

    // ── Scroll Animations ──
    function initAnimations() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    
                    // Trigger counter animation for hero stats
                    if (entry.target.classList.contains('hero-stat')) {
                        animateCounter(entry.target);
                    }
                    
                    // Trigger metric bar animation
                    if (entry.target.closest('.performance-metrics')) {
                        animateMetrics();
                    }
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        });

        document.querySelectorAll('.animate-on-scroll').forEach(el => {
            observer.observe(el);
        });
    }

    // ── Counter Animation ──
    function animateCounter(statElement) {
        const valueEl = statElement.querySelector('.stat-value');
        if (!valueEl || valueEl.dataset.animated) return;
        
        valueEl.dataset.animated = 'true';
        const target = parseFloat(valueEl.dataset.count);
        const isDecimal = valueEl.dataset.decimal === 'true';
        const duration = 2000;
        const start = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - start;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = eased * target;
            
            if (isDecimal) {
                valueEl.textContent = current.toFixed(1);
            } else {
                valueEl.textContent = Math.floor(current).toLocaleString();
            }
            
            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                if (isDecimal) {
                    valueEl.textContent = target.toFixed(1);
                } else {
                    valueEl.textContent = target.toLocaleString();
                }
            }
        }
        
        requestAnimationFrame(update);
    }

    // ── Metric Bars Animation ──
    let metricsAnimated = false;
    function animateMetrics() {
        if (metricsAnimated) return;
        metricsAnimated = true;
        
        const metrics = document.querySelectorAll('.metric');
        metrics.forEach((metric, index) => {
            setTimeout(() => {
                const bar = metric.querySelector('.metric-bar');
                const targetWidth = bar.dataset.width;
                metric.style.setProperty('--target-width', targetWidth + '%');
                metric.classList.add('animated');
            }, index * 200);
        });
    }

    // ── Gallery Lightbox ──
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxClose = document.querySelector('.lightbox-close');
    const lightboxPrev = document.querySelector('.lightbox-prev');
    const lightboxNext = document.querySelector('.lightbox-next');
    
    let currentImageIndex = 0;
    const galleryImages = [];

    galleryItems.forEach((item, index) => {
        const img = item.querySelector('img');
        galleryImages.push({
            src: img.src,
            title: item.dataset.title || ''
        });
        
        item.addEventListener('click', () => {
            currentImageIndex = index;
            openLightbox();
        });
    });

    function openLightbox() {
        lightboxImg.src = galleryImages[currentImageIndex].src;
        lightboxCaption.textContent = galleryImages[currentImageIndex].title;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    function navigateLightbox(direction) {
        currentImageIndex += direction;
        if (currentImageIndex < 0) currentImageIndex = galleryImages.length - 1;
        if (currentImageIndex >= galleryImages.length) currentImageIndex = 0;
        
        lightboxImg.style.opacity = '0';
        lightboxImg.style.transform = 'scale(0.95)';
        
        setTimeout(() => {
            lightboxImg.src = galleryImages[currentImageIndex].src;
            lightboxCaption.textContent = galleryImages[currentImageIndex].title;
            lightboxImg.style.opacity = '1';
            lightboxImg.style.transform = 'scale(1)';
        }, 200);
    }

    lightboxClose.addEventListener('click', closeLightbox);
    lightboxPrev.addEventListener('click', () => navigateLightbox(-1));
    lightboxNext.addEventListener('click', () => navigateLightbox(1));
    
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    // Keyboard nav for lightbox
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') navigateLightbox(-1);
        if (e.key === 'ArrowRight') navigateLightbox(1);
    });

    // ── Parallax on Hero Video ──
    const heroVideo = document.getElementById('heroVideo');
    window.addEventListener('scroll', () => {
        if (heroVideo) {
            const scrolled = window.scrollY;
            if (scrolled < window.innerHeight) {
                heroVideo.style.transform = `translateY(${scrolled * 0.3}px) scale(${1 + scrolled * 0.0003})`;
            }
        }
    });

    // ── Page Transition on Nav Clicks ──
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            // Quick flash animation on page
            const flash = document.createElement('div');
            flash.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(220, 20, 60, 0.05);
                z-index: 9998;
                pointer-events: none;
                animation: pageFlash 0.6s ease forwards;
            `;
            document.body.appendChild(flash);
            
            setTimeout(() => flash.remove(), 600);
        });
    });

    // Add page flash keyframes
    const style = document.createElement('style');
    style.textContent = `
        @keyframes pageFlash {
            0% { opacity: 1; }
            100% { opacity: 0; }
        }
    `;
    document.head.appendChild(style);

    // ── Tilt Effect on Feature Cards ──
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) translateY(0)';
        });
    });

    // ── Spec Cards Hover Glow ──
    const specCards = document.querySelectorAll('.spec-card');
    specCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(220, 20, 60, 0.06), rgba(255, 255, 255, 0.03))`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.background = 'rgba(255, 255, 255, 0.03)';
        });
    });

    // ── Image Reveal Animation ──
    const imageReveals = document.querySelectorAll('.image-reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.clipPath = 'inset(0 0 0 0)';
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    imageReveals.forEach(el => {
        el.style.clipPath = 'inset(0 100% 0 0)';
        el.style.transition = 'clip-path 1s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        revealObserver.observe(el);
    });

    // ── Timeline Dot Glow on Scroll ──
    const timelineDots = document.querySelectorAll('.timeline-dot');
    const dotObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.background = 'var(--ferrari-red)';
                entry.target.style.boxShadow = '0 0 20px rgba(220, 20, 60, 0.5)';
            }
        });
    }, { threshold: 0.5 });

    timelineDots.forEach(dot => dotObserver.observe(dot));

});
