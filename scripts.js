document.addEventListener('DOMContentLoaded', () => {
    const floatingLayer = document.createElement('div');
    floatingLayer.className = 'floating-layer';
    document.body.appendChild(floatingLayer);

    const isAcceptancePage = window.location.pathname.toLowerCase().includes('aceptacion');
    const symbols = isAcceptancePage
        ? ['♡', '❤', '✧', '⋆', '🌸', '❥']
        : ['♡', '✧', '⋆', '·'];

    const colors = ['#f8bbd0', '#e1bee7', '#ff80ab', '#ea80fc', '#ffffff'];

    function spawnSymbol(customLeft = null) {
        const el = document.createElement('span');
        el.className = 'floating-symbol';
        el.textContent = symbols[Math.floor(Math.random() * symbols.length)];

        const left = customLeft !== null ? customLeft : Math.random() * 100;
        const size = Math.random() * 14 + 12;
        const duration = Math.random() * 6 + 7;

        el.style.left = `${left}vw`;
        el.style.fontSize = `${size}px`;
        el.style.color = colors[Math.floor(Math.random() * colors.length)];
        el.style.animationDuration = `${duration}s`;
        el.style.textShadow = '0 0 8px rgba(248, 187, 208, 0.6)';

        floatingLayer.appendChild(el);

        setTimeout(() => {
            el.remove();
        }, duration * 1000);
    }

    const intervalMs = isAcceptancePage ? 450 : 1100;
    setInterval(() => spawnSymbol(), intervalMs);

    if (isAcceptancePage) {
        for (let i = 0; i < 22; i++) {
            setTimeout(() => spawnSymbol(Math.random() * 100), i * 120);
        }
    }

    const acceptBtn = document.querySelector('.btn-aceptar');
    if (acceptBtn) {
        acceptBtn.addEventListener('mouseenter', () => {
            for (let i = 0; i < 6; i++) {
                setTimeout(() => spawnSymbol(35 + Math.random() * 30), i * 80);
            }
        });
    }

    const readableElements = document.querySelectorAll('main p, main img');
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08 });

        readableElements.forEach((el) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(14px)';
            el.style.transition = 'opacity 0.65s ease, transform 0.65s ease';
            observer.observe(el);
        });
    }
});