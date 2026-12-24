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

    const diagrams = [
        ['Site A', 'Site B', 'ISP 1', 'ISP 2', 'BGP'],
        ['Source', 'Deploy', 'GitHub Actions', 'Azure DevOps', 'Checks'],
        ['Client', 'API', 'Identity', 'Permissions', 'Access'],
        ['Risk', 'Review', 'Control', 'Evidence', 'ISO 27001']
    ];
    // All paths share the same label and endpoint coordinates.
    const wire = document.querySelector('.wire');
    const paths = [
        wire.firstElementChild.getAttribute('d'),
        'M91 152 240 62 390 152 240 248 91 152H390',
        'M91 152H390M91 152Q100 62 240 62Q380 62 390 152M91 152Q100 248 240 248Q380 248 390 152',
        'M91 152C91 32 390 32 390 152C390 280 91 280 91 152ZM91 152H390'
    ];
    const captions = document.querySelectorAll('.captions text');
    const topics = document.querySelectorAll('.topics details');
    topics.forEach((topic, index) => {
        topic.addEventListener('toggle', () => {
            if (!topic.open) return;
            topics.forEach(other => { if (other !== topic) other.open = false; });
            wire.firstElementChild.setAttribute('d', paths[index]);
            const pulse = wire.querySelector('.signal');
            const next = pulse.cloneNode(false);
            next.setAttribute('d', paths[index]);
            pulse.replaceWith(next);
            captions.forEach((text, i) => { text.textContent = diagrams[index][i]; });
        });
    });
})();
