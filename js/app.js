/* ═══════════════════════════════════════════
   VIBHUTI INTERIORS — Premium Interior Design
   JavaScript — Animations & Interactions
   ═══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
    document.body.classList.add('js-ready');

    // ── INTRO SPLASH ANIMATION ──
    const splash = document.getElementById('intro-splash');
    const introWords = document.querySelectorAll('.intro-word');
    const introTagline = document.querySelector('.intro-tagline');
    const introLineTop = document.querySelector('.intro-line-top');
    const introLineBottom = document.querySelector('.intro-line-bottom');

    // Prevent scrolling during intro
    document.body.style.overflow = 'hidden';

    // Animate intro sequence
    setTimeout(() => {
        introLineTop.classList.add('animate');
    }, 300);

    introWords.forEach((word) => {
        const delay = parseInt(word.dataset.delay) || 0;
        setTimeout(() => {
            word.classList.add('animate');
        }, 500 + delay);
    });

    setTimeout(() => {
        introTagline.classList.add('animate');
    }, 1200);

    setTimeout(() => {
        introLineBottom.classList.add('animate');
    }, 1400);

    // Fade out splash and show site
    setTimeout(() => {
        splash.classList.add('fade-out');
        document.body.style.overflow = '';
        
        // Remove splash from DOM after animation
        setTimeout(() => {
            splash.style.display = 'none';
            // Trigger hero animations after splash
            animateHeroContent();
        }, 800);
    }, 3000);


    // ── HERO CONTENT ANIMATION ──
    function animateHeroContent() {
        const revealTexts = document.querySelectorAll('.reveal-text');
        revealTexts.forEach((el, i) => {
            setTimeout(() => {
                el.classList.add('visible');
            }, 200 + (i * 200));
        });
    }


    // ── HERO SLIDER ──
    const heroSlides = document.querySelectorAll('.hero-slide');
    let currentSlide = 0;
    let sliderInterval;

    function nextSlide() {
        if (heroSlides.length === 0) return;
        heroSlides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % heroSlides.length;
        heroSlides[currentSlide].classList.add('active');
    }

    function startSlider() {
        stopSlider();
        sliderInterval = setInterval(nextSlide, 6000);
    }

    function stopSlider() {
        if (sliderInterval) {
            clearInterval(sliderInterval);
        }
    }

    startSlider();

    // Pause slider when page is in background to save CPU and battery
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            stopSlider();
        } else {
            startSlider();
        }
    });


    // ── NAVBAR SCROLL EFFECTS ──
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    function handleNavScroll() {
        const scrollY = window.scrollY;

        // Navbar background on scroll
        if (scrollY > 80) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active nav link based on scroll position
        const isAtBottom = (window.innerHeight + window.scrollY) >= (document.documentElement.scrollHeight - 100);

        if (isAtBottom) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#contact') {
                    link.classList.add('active');
                }
            });
        } else {
            sections.forEach(section => {
                const sectionTop = section.offsetTop - 120;
                const sectionHeight = section.offsetHeight;
                const sectionId = section.getAttribute('id');

                if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${sectionId}`) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        }
    }

    window.addEventListener('scroll', handleNavScroll, { passive: true });


    // ── MOBILE MENU ──
    const hamburger = document.getElementById('hamburger');
    const navLinksContainer = document.getElementById('nav-links');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinksContainer.classList.toggle('active');
    });

    // Close mobile menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinksContainer.classList.remove('active');
        });
    });

    // Reset mobile menu classes on screen width resize
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            hamburger.classList.remove('active');
            navLinksContainer.classList.remove('active');
        }
    }, { passive: true });


    // ── SCROLL ANIMATIONS (Intersection Observer) ──
    const animateElements = document.querySelectorAll('.animate-on-scroll');

    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add staggered delay for items in grid
                const parent = entry.target.parentElement;
                const siblings = parent.querySelectorAll('.animate-on-scroll');
                const index = Array.from(siblings).indexOf(entry.target);
                
                setTimeout(() => {
                    entry.target.classList.add('animated');
                }, index * 100);

                scrollObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animateElements.forEach(el => {
        scrollObserver.observe(el);
    });


    // ── COUNTER ANIMATION (Stats) ──
    const statNumbers = document.querySelectorAll('.stat-number');

    function animateCounter(el) {
        const target = parseInt(el.dataset.target);
        const duration = 2000;
        const start = 0;
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(eased * (target - start) + start);
            
            el.textContent = current;

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                el.textContent = target;
            }
        }

        requestAnimationFrame(update);
    }

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(num => {
        statsObserver.observe(num);
    });


    // ── INSTAGRAM FLOATING BUTTON ──
    const instagramFloat = document.getElementById('instagram-float');

    function handleInstagramVisibility() {
        if (window.scrollY > 400) {
            instagramFloat.classList.add('visible');
        } else {
            instagramFloat.classList.remove('visible');
        }
    }

    window.addEventListener('scroll', handleInstagramVisibility, { passive: true });


    // ── IMAGE LIGHTBOX ──
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    function openLightbox(imgSrc) {
        lightboxImg.src = imgSrc;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            openLightbox(img.src);
        });
    });

    portfolioItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            openLightbox(img.src);
        });
    });

    document.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
    
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });


    // ── SMOOTH SCROLL for anchor links ──
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(targetId);
            
            if (target) {
                const offset = 80;
                const targetPosition = target.getBoundingClientRect().top + window.scrollY - offset;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });


    // ── PARALLAX EFFECT ON HERO (throttled with rAF) ──
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                const scrollY = window.scrollY;
                const heroContent = document.querySelector('.hero-content');
                if (scrollY < window.innerHeight && heroContent) {
                    heroContent.style.transform = `translateY(${scrollY * 0.3}px)`;
                    heroContent.style.opacity = 1 - (scrollY / window.innerHeight * 0.8);
                }
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });


    // ── LAZY LOAD IMAGES ──
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    imageObserver.unobserve(entry.target);
                }
            });
        });

        lazyImages.forEach(img => {
            img.style.opacity = '0';
            img.style.transition = 'opacity 0.5s ease';
            
            if (img.complete) {
                img.style.opacity = '1';
            } else {
                img.addEventListener('load', () => {
                    img.style.opacity = '1';
                });
                imageObserver.observe(img);
            }
        });
    }

    // ── GALLERY FILTER LOGIC ──
    const filterBtns = document.querySelectorAll('.filter-btn');
    const filterItems = document.querySelectorAll('.gallery-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(filterBtn => filterBtn.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            filterItems.forEach(item => {
                const itemClasses = item.classList;
                
                // If filter is 'all' or item has the class matching the filter
                if (filterValue === 'all' || itemClasses.contains(filterValue)) {
                    item.classList.remove('hide');
                    // setTimeout to ensure layout recalculation before showing
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    item.classList.add('hide');
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                }
            });
        });
    });

    // ── CONSULTATION FORM HANDLER ──
    const consultForm = document.getElementById('consultation-form');
    const formStatus = document.getElementById('form-status');

    if (consultForm) {
        consultForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const submitBtn = consultForm.querySelector('.submit-btn');
            const originalText = submitBtn.innerHTML;
            
            // Loading state
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span>Sending...</span>';
            formStatus.textContent = '';
            formStatus.className = 'form-status';

            const formData = new FormData(consultForm);

            try {
                const response = await fetch(consultForm.action, {
                    method: 'POST',
                    body: formData,
                    headers: { 'Accept': 'application/json' }
                });

                if (response.ok) {
                    formStatus.textContent = 'Thank you! Your inquiry has been sent. We will contact you shortly.';
                    formStatus.classList.add('success');
                    consultForm.reset();
                } else {
                    const data = await response.json();
                    formStatus.textContent = data.errors ? data.errors.map(error => error.message).join(', ') : 'Oops! There was a problem submitting your form.';
                    formStatus.classList.add('error');
                }
            } catch (error) {
                formStatus.textContent = 'Oops! There was a problem submitting your form. Please try again.';
                formStatus.classList.add('error');
            } finally {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
            }
        });
    }

});
