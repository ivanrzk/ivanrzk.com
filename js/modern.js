(() => {
    const menu = document.querySelector('[data-menu]');
    const menuToggle = document.querySelector('[data-menu-toggle]');
    const menuLabel = menuToggle?.querySelector('.menu-label');

    const closeMenu = (restoreFocus = false) => {
        menu?.classList.remove('open');
        menuToggle?.setAttribute('aria-expanded', 'false');
        menuToggle?.setAttribute('aria-label', 'Open menu');
        if (menuLabel) menuLabel.textContent = 'Menu';
        if (restoreFocus) menuToggle?.focus();
    };

    menuToggle?.addEventListener('click', () => {
        const isOpen = menu?.classList.toggle('open') ?? false;
        menuToggle.setAttribute('aria-expanded', String(isOpen));
        menuToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
        if (menuLabel) menuLabel.textContent = isOpen ? 'Close' : 'Menu';
    });

    menu?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => closeMenu()));

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && menu?.classList.contains('open')) closeMenu(true);
    });
    document.addEventListener('pointerdown', (event) => {
        if (!menu?.classList.contains('open')) return;
        if (!menu.contains(event.target) && !menuToggle?.contains(event.target)) closeMenu();
    });
    window.matchMedia('(min-width: 1041px)').addEventListener('change', (event) => {
        if (event.matches) closeMenu();
    });

    menu?.addEventListener('focusout', event => {
        if (event.relatedTarget && !menu.contains(event.relatedTarget) && !menuToggle.contains(event.relatedTarget)) closeMenu();
    });

    const clock = document.getElementById('clock');
    const localTime = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'America/Argentina/Cordoba', hour: '2-digit', minute: '2-digit'
    });
    function refreshTime() {
        clock.textContent = localTime.format(new Date());
        clock.dateTime = clock.textContent;
    }
    refreshTime();
    setInterval(refreshTime, 15000);
    document.addEventListener('visibilitychange', refreshTime);

    const hero = document.getElementById('home');
    const motion = hero.querySelector('.motion');
    motion.hidden = false;
    motion.addEventListener('click', () => {
        const paused = hero.classList.toggle('paused');
        motion.querySelector('span').textContent = paused ? 'Play motion' : 'Pause motion';
    });
    if ('IntersectionObserver' in window) {
        new IntersectionObserver(([entry]) => {
            hero.classList.toggle('offscreen', !entry.isIntersecting);
        }).observe(hero);
    }

    // Keep the example beside its own text even in browsers without named accordions.
    const topics = document.querySelectorAll('.topics details');
    topics.forEach(topic => topic.addEventListener('toggle', () => {
        if (!topic.open) return;
        for (const other of topics) {
            if (other !== topic) other.open = false;
        }
        // Closing a tall example above this one can move its heading behind the header.
        const heading = topic.querySelector('summary');
        if (heading === document.activeElement || topic.matches(':hover')) {
            requestAnimationFrame(() => {
                const header = document.querySelector('header');
                if (heading.getBoundingClientRect().top < header.getBoundingClientRect().bottom) {
                    heading.scrollIntoView({ block: 'start', behavior: 'instant' });
                }
            });
        }
    }));
})();
