(() => {
    const header = document.querySelector('[data-header]');
    const menu = document.querySelector('[data-menu]');
    const menuToggle = document.querySelector('[data-menu-toggle]');
    const menuLabel = menuToggle?.querySelector('.menu-label');
    const backTop = document.querySelector('[data-back-top]');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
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

    const updateScrollState = () => {
        header?.classList.toggle('scrolled', window.scrollY > 24);
    };
    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });

    backTop?.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });

})();
