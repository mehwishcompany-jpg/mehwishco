// ===== DOM Ready =====
document.addEventListener('DOMContentLoaded', () => {
    // Mouse glow
    const glow = document.querySelector('.mouse-glow');
    document.addEventListener('mousemove', (e) => {
        if (glow) {
            glow.style.left = e.clientX + 'px';
            glow.style.top = e.clientY + 'px';
        }
    });

    // Mobile menu
    const menuToggle = document.getElementById('mobileMenuToggle');
    const mainNav = document.getElementById('mainNav');
    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            mainNav.classList.toggle('active');
            const expanded = mainNav.classList.contains('active');
            menuToggle.setAttribute('aria-expanded', expanded);
        });
    }

    // Search overlay
    const searchToggle = document.getElementById('searchToggle');
    const searchOverlay = document.getElementById('searchOverlay');
    const searchClose = document.getElementById('searchClose');
    const searchInput = document.getElementById('searchInput');
    if (searchToggle && searchOverlay) {
        searchToggle.addEventListener('click', () => {
            searchOverlay.classList.add('active');
            searchOverlay.setAttribute('aria-hidden', 'false');
            searchInput.focus();
        });
        searchClose.addEventListener('click', () => {
            searchOverlay.classList.remove('active');
            searchOverlay.setAttribute('aria-hidden', 'true');
        });
        // Simple search filter (demo)
        searchInput.addEventListener('input', (e) => {
            const results = document.getElementById('searchResults');
            const term = e.target.value.toLowerCase();
            if (term.length > 1) {
                results.innerHTML = `<p>Search results for "<strong>${term}</strong>" (demo).</p>`;
            } else {
                results.innerHTML = '';
            }
        });
    }

    // Back to top
    const backToTop = document.getElementById('backToTop');
    if (backToTop) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) backToTop.style.opacity = '1';
            else backToTop.style.opacity = '0.5';
        });
        backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }

    // Stat counter animation
    const stats = document.querySelectorAll('.stat-number');
    const animateStats = () => {
        stats.forEach(stat => {
            const target = +stat.getAttribute('data-count');
            const duration = 2000;
            const step = target / (duration / 30);
            let current = 0;
            const update = () => {
                current += step;
                if (current < target) {
                    stat.textContent = Math.floor(current);
                    requestAnimationFrame(update);
                } else {
                    stat.textContent = target;
                }
            };
            update();
        });
    };
    // Intersection Observer for stats
    const heroSection = document.getElementById('hero');
    if (heroSection && stats.length) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => { if (entry.isIntersecting) { animateStats(); observer.disconnect(); } });
        }, { threshold: 0.5 });
        observer.observe(heroSection);
    }

    // Portfolio filter
    const filterBtns = document.querySelectorAll('.filter-btn');
    const filterItems = document.querySelectorAll('.portfolio-item.filterable');
    if (filterBtns.length) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const filter = btn.dataset.filter;
                filterItems.forEach(item => {
                    if (filter === 'all' || item.classList.contains(filter)) {
                        item.style.display = 'block';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });
    }

    // Carousel
    const slides = document.querySelectorAll('.carousel-slide');
    if (slides.length) {
        let currentSlide = 0;
        const prevBtn = document.getElementById('carouselPrev');
        const nextBtn = document.getElementById('carouselNext');
        const dotsContainer = document.getElementById('carouselDots');
        slides.forEach((_, i) => {
            const dot = document.createElement('button');
            dot.classList.add('carousel-dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(i));
            dotsContainer.appendChild(dot);
        });
        const dots = document.querySelectorAll('.carousel-dot');
        const goToSlide = (index) => {
            slides.forEach(s => s.classList.remove('active'));
            dots.forEach(d => d.classList.remove('active'));
            slides[index].classList.add('active');
            dots[index].classList.add('active');
            currentSlide = index;
            document.getElementById('carouselSlides').style.transform = `translateX(-${index * 100}%)`;
        };
        prevBtn.addEventListener('click', () => {
            currentSlide = (currentSlide - 1 + slides.length) % slides.length;
            goToSlide(currentSlide);
        });
        nextBtn.addEventListener('click', () => {
            currentSlide = (currentSlide + 1) % slides.length;
            goToSlide(currentSlide);
        });
    }

    // Checkout modal
    const checkoutModal = document.getElementById('checkoutModal');
    const closeCheckout = document.getElementById('closeCheckout');
    const openCheckoutBtns = document.querySelectorAll('.open-checkout');
    const checkoutForm = document.getElementById('checkoutForm');
    const productNameSpan = document.getElementById('checkoutProductName');
    const totalSpan = document.getElementById('checkoutTotal');

    if (openCheckoutBtns.length) {
        openCheckoutBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const product = btn.dataset.product;
                const price = btn.dataset.price;
                productNameSpan.textContent = `Product: ${product}`;
                totalSpan.textContent = `$${price}`;
                checkoutModal.classList.add('active');
                checkoutModal.setAttribute('aria-hidden', 'false');
            });
        });
    }
    closeCheckout?.addEventListener('click', () => {
        checkoutModal.classList.remove('active');
        checkoutModal.setAttribute('aria-hidden', 'true');
    });
    window.addEventListener('click', (e) => {
        if (e.target === checkoutModal) {
            checkoutModal.classList.remove('active');
            checkoutModal.setAttribute('aria-hidden', 'true');
        }
    });
    checkoutForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Demo payment successful! (No real transaction)');
        checkoutModal.classList.remove('active');
        checkoutModal.setAttribute('aria-hidden', 'true');
        checkoutForm.reset();
    });

    // Contact form validation
    const contactForm = document.getElementById('contactForm');
    const formFeedback = document.getElementById('formFeedback');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();
            if (!name || !email || !message) {
                formFeedback.textContent = 'Please fill in all required fields.';
                formFeedback.style.color = 'red';
                return;
            }
            if (!/^\S+@\S+\.\S+$/.test(email)) {
                formFeedback.textContent = 'Please enter a valid email.';
                formFeedback.style.color = 'red';
                return;
            }
            formFeedback.textContent = 'Thank you! Your message has been sent. We will contact you soon.';
            formFeedback.style.color = 'green';
            contactForm.reset();
            setTimeout(() => { formFeedback.textContent = ''; }, 4000);
        });
    }

    // Lazy load images (placeholder for real images)
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    if ('loading' in HTMLImageElement.prototype) {
        lazyImages.forEach(img => { img.src = img.dataset.src; });
    }
});