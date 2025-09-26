document.addEventListener('DOMContentLoaded', () => {

    // Header uchun animatsiya
    const header = document.querySelector('.main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Qisqa video uchun funksiya (namuna)
    const videoBtn = document.querySelector('.btn-hero-video');
    videoBtn.addEventListener('click', () => {
        alert("Bu yerda videodan popup oynasi ochiladi va videoni ko'rsatadi!");
        // Popup oynasi yaratish va videoni joylash uchun haqiqiy kod
        // const videoModal = document.createElement('div');
        // videoModal.innerHTML = `<div class="video-popup">...</div>`;
        // document.body.appendChild(videoModal);
    });

    // "PinkyPig" bo'limidagi tasvir uchun animatsiya (hover effekti)
    const pigImage = document.querySelector('.pig-image');
    if (pigImage) {
        pigImage.addEventListener('mouseover', () => {
            pigImage.style.transform = 'scale(1.1) rotate(-8deg)';
        });
        pigImage.addEventListener('mouseout', () => {
            pigImage.style.transform = 'scale(1) rotate(0deg)';
        });
    }

    // Scrollga asoslangan animatsiyalar
    // Elementlarni kuzatish uchun IntersectionObserver
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Animatsiya uchun elementlarni topish
    const animatedElements = document.querySelectorAll('.feature-card, .pig-content, .parent-control-section h2, .control-item, .call-to-action-section h2');

    animatedElements.forEach(el => {
        el.style.opacity = 0;
        el.style.transform = 'translateY(50px)';
        el.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
        observer.observe(el);
    });

    // tugmalarga chiroyli effekt
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            btn.style.setProperty('--x', `${x}px`);
            btn.style.setProperty('--y', `${y}px`);
        });
    });
});