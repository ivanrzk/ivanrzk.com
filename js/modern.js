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
    const rosario = { timeZone: 'America/Argentina/Cordoba', hour: '2-digit', minute: '2-digit' };
    let localTime;
    try {
        localTime = new Intl.DateTimeFormat('en-GB', { ...rosario, timeZoneName: 'shortOffset' });
    } catch {
        // Older WebViews still get the local time if shortOffset is unsupported.
        localTime = new Intl.DateTimeFormat('en-GB', rosario);
    }
    function refreshTime() {
        const parts = Object.fromEntries(localTime.formatToParts(new Date()).map(p => [p.type, p.value]));
        const time = parts.hour + ':' + parts.minute;
        const offset = parts.timeZoneName?.replace('GMT', 'UTC').replace('-', '\u2212');
        clock.dateTime = time;
        clock.textContent = offset ? time + ' ' + offset : time;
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

    // Let the reader set the pace. Never collapse a section above the viewport.
    const group = document.querySelector('.topics');
    const topics = [...group.querySelectorAll('details')];
    const training = document.querySelector('details.credentials');
    const cards = [...topics, training];
    const compact = matchMedia('(max-width: 740px)');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const header = document.querySelector('header');
    const touched = new WeakSet();
    const figures = topics.map(card => card.querySelector('.schematic'));
    const rail = document.createElement('div');
    rail.className = 'reading-rail';
    const column = document.createElement('div');
    column.className = 'reading-column';
    group.append(column, rail);
    for (const card of topics) {
        card.removeAttribute('name');
        column.append(card);
    }
    group.classList.add('guided');
    let selected;
    let pinned;
    let frame;
    let previousY = scrollY;
    let destination;
    let finishTimer;
    let bypassTraining = false;

    function showFigure(card) {
        if (card === selected) return;
        selected = card;
        if (card) {
            const figure = figures[topics.indexOf(card)].cloneNode(true);
            rail.replaceChildren(figure);
        } else rail.replaceChildren();
    }

    function readPage() {
        frame = 0;
        const top = header.getBoundingClientRect().bottom;
        const space = innerHeight - top;
        const line = top + space * .68;
        const focus = top + space * .34;
        const movingDown = scrollY >= previousY;
        // A full-page scroll may carry a heading past the trigger in one frame.
        // Only reveal content if its heading is still in the reading area.
        const revealFrom = top - 25;
        previousY = scrollY;
        const manual = reduced.matches || hero.classList.contains('paused');
        const bounds = group.getBoundingClientRect();
        if (bounds.bottom <= top || bounds.top >= innerHeight) pinned = null;
        if (bounds.bottom > top && bounds.top < innerHeight) {
            let current;
            for (const card of topics) {
                const box = card.getBoundingClientRect();
                if (!card.open && !manual && !destination && movingDown &&
                    !touched.has(card) && box.top >= revealFrom && box.top <= line) {
                    card.open = true;
                }
                if (card.open && (!current || box.top <= focus)) current = card;
            }
            if (pinned) {
                const box = pinned.getBoundingClientRect();
                if (!pinned.open || box.bottom < top || box.top > innerHeight) pinned = null;
            }
            if (!compact.matches) showFigure(pinned || current);
        }
        const y = training.getBoundingClientRect().top;
        if (y > innerHeight && destination !== '#contact') bypassTraining = false;
        if (!manual && !destination && !bypassTraining && !training.open && !touched.has(training) &&
            y >= revealFrom && y <= top + space * .82) training.open = true;
    }

    function schedule() {
        if (!frame) frame = requestAnimationFrame(readPage);
    }
    for (const card of cards) {
        card.querySelector('summary').addEventListener('click', () => {
            touched.add(card);
            if (card !== training) pinned = card.open ? null : card;
            schedule();
        });
        card.addEventListener('toggle', schedule);
    }

    // A direct link to Contact or Experience should bypass intermediate reveals.
    function finishJump() {
        clearTimeout(finishTimer);
        destination = null;
        schedule();
    }
    function jumpTo(hash) {
        if (!hash) return;
        destination = hash;
        if (hash === '#contact') bypassTraining = true;
        if (hash === '#credentials') bypassTraining = false;
        if (hash === '#credentials' && !touched.has(training) && !reduced.matches &&
            !hero.classList.contains('paused')) training.open = true;
        clearTimeout(finishTimer);
        finishTimer = setTimeout(finishJump, 900);
    }
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', event => {
            if (!event.defaultPrevented && !event.metaKey && !event.ctrlKey) jumpTo(link.hash);
        });
    });
    window.addEventListener('scroll', () => {
        if (destination) {
            if (destination === '#contact') bypassTraining = true;
            clearTimeout(finishTimer);
            finishTimer = setTimeout(finishJump, 140);
        }
        schedule();
    }, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('pageshow', schedule);
    motion.addEventListener('click', schedule);
    reduced.addEventListener('change', schedule);
    window.addEventListener('hashchange', () => jumpTo(location.hash));
    if (location.hash) jumpTo(location.hash);
    schedule();
})();
