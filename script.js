document.addEventListener('DOMContentLoaded', function () {
    // Mobile menu toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const body = document.body;
    if (menuToggle) {
        menuToggle.addEventListener('click', function () {
            const expanded = this.getAttribute('aria-expanded') === 'true';
            this.setAttribute('aria-expanded', String(!expanded));
            body.classList.toggle('nav-open');
        });
    }

    // Elements to reveal on scroll
    const selectors = ['.products', '.card', '.say', '.store', '.login', '.hd1'];
    const elements = document.querySelectorAll(selectors.join(', '));

    elements.forEach(el => el.classList.add('reveal'));

    // IntersectionObserver for reveal effect
    if ('IntersectionObserver' in window) {
        const obs = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target);
                }
            });
        }, { root: null, rootMargin: '0px', threshold: 0.12 });

        elements.forEach(el => obs.observe(el));
    } else {
        // Fallback: simple on-scroll check
        function onScrollReveal() {
            const triggerBottom = window.innerHeight * 0.9;
            elements.forEach(el => {
                const rect = el.getBoundingClientRect();
                if (rect.top < triggerBottom) el.classList.add('active');
            });
        }
        window.addEventListener('scroll', onScrollReveal);
        onScrollReveal();
    }

    // Header shadow change on scroll
    const header = document.querySelector('header');
    function checkHeader() {
        if (!header) return;
        if (window.scrollY > 20) header.classList.add('scrolled');
        else header.classList.remove('scrolled');
    }
    window.addEventListener('scroll', checkHeader);
    checkHeader();

    // Handle subscription form
    const subscribeForm = document.getElementById('subscribeForm');
    if (subscribeForm) {
        subscribeForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            // Here you would typically send this to your server
            alert('Thank you for subscribing! We\'ll keep you updated.');
            this.reset();
        });
    }

    // Property video controls
    const propertyVideo = document.getElementById('propertyVideo');
    const playPauseBtn = document.querySelector('.play-pause');
    const muteUnmuteBtn = document.querySelector('.mute-unmute');

    if (propertyVideo && playPauseBtn && muteUnmuteBtn) {
        // Start playing when video is loaded
        propertyVideo.addEventListener('loadedmetadata', () => {
            propertyVideo.play().catch(() => {
                // Auto-play blocked, show play button
                playPauseBtn.querySelector('i').classList.replace('fa-pause', 'fa-play');
            });
        });

        // Play/Pause button
        playPauseBtn.addEventListener('click', () => {
            const icon = playPauseBtn.querySelector('i');
            if (propertyVideo.paused) {
                propertyVideo.play();
                icon.classList.replace('fa-play', 'fa-pause');
            } else {
                propertyVideo.pause();
                icon.classList.replace('fa-pause', 'fa-play');
            }
        });

        // Mute/Unmute button
        muteUnmuteBtn.addEventListener('click', () => {
            const icon = muteUnmuteBtn.querySelector('i');
            propertyVideo.muted = !propertyVideo.muted;
            icon.classList.replace(
                propertyVideo.muted ? 'fa-volume-up' : 'fa-volume-mute',
                propertyVideo.muted ? 'fa-volume-mute' : 'fa-volume-up'
            );
        });
    }

    // Initialize carousels
    function initializeCarousel(containerSelector) {
        const container = document.querySelector(containerSelector);
        if (!container) return;

        const track = container.querySelector('.carousel-track');
        const prevButton = container.querySelector('.carousel-button.prev');
        const nextButton = container.querySelector('.carousel-button.next');
        const slides = container.querySelectorAll('.carousel-slide, .products');

        if (track && prevButton && nextButton && slides.length) {
            let currentIndex = 0;
            const slideWidth = 320; // slide width + gap

            function updateButtons() {
                prevButton.style.opacity = currentIndex === 0 ? '0.5' : '1';
                nextButton.style.opacity =
                    currentIndex >= slides.length - Math.floor(track.clientWidth / slideWidth)
                        ? '0.5' : '1';
            }

            prevButton.addEventListener('click', () => {
                if (currentIndex > 0) {
                    currentIndex--;
                    track.scrollTo({
                        left: currentIndex * slideWidth,
                        behavior: 'smooth'
                    });
                    updateButtons();
                }
            });

            nextButton.addEventListener('click', () => {
                if (currentIndex < slides.length - 1) {
                    currentIndex++;
                    track.scrollTo({
                        left: currentIndex * slideWidth,
                        behavior: 'smooth'
                    });
                    updateButtons();
                }
            });

            // Update buttons on resize
            window.addEventListener('resize', updateButtons);
            // Initial button state
            updateButtons();
        }
    }

    // Initialize both carousels
    initializeCarousel('.ads-carousel');
    initializeCarousel('.main-carousel');
});
