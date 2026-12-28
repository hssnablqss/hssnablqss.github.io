(() => {

    const reducedMotion = matchMedia(
        '(prefers-reduced-motion: reduce)'
    );

    function motionEnabled() {
        return (
            !reducedMotion.matches &&
            !document.body.classList.contains('motion-paused')
        );
    }


    /* ===== RETRO TV OVERLAY ===== */

    const transition = document.createElement('div');

    transition.id = 'cinemaTransition';
    transition.setAttribute('aria-hidden', 'true');

    transition.innerHTML = `
        <div class="tv-panel tv-top"></div>
        <div class="tv-panel tv-bottom"></div>
        <div class="tv-scanline"></div>
    `;

    document.body.append(transition);

    let transitionTimer;

    function playTVTransition() {

        if (!motionEnabled()) return;

        clearTimeout(transitionTimer);

        transition.classList.remove('is-playing');

        void transition.offsetWidth;

        transition.classList.add('is-playing');

        transitionTimer = setTimeout(() => {
            transition.classList.remove('is-playing');
        }, 720);

    }


    /* ===== WAVE TEXT ===== */

    function prepareHeading(heading) {

        if (heading.dataset.cinematicReady) return;

        const original = heading.textContent
            .trim()
            .replace(/\s+/g, ' ');

        heading.setAttribute('aria-label', original);

        const fragment = document.createDocumentFragment();

        let index = 0;

        original.split(' ').forEach((word, wordIndex) => {

            if (wordIndex > 0) {
                fragment.append(
                    document.createTextNode(' ')
                );
            }

            const wordElement = document.createElement('span');

            wordElement.className = 'cine-word';
            wordElement.setAttribute('aria-hidden', 'true');

            [...word].forEach(letter => {

                const span = document.createElement('span');

                span.className = 'cine-letter';
                span.textContent = letter;

                span.style.setProperty(
                    '--letter-delay',
                    Math.min(index * 25, 400) + 'ms'
                );

                wordElement.append(span);

                index++;

            });

            fragment.append(wordElement);

        });

        heading.replaceChildren(fragment);

        heading.dataset.cinematicReady = 'true';

    }

    function animateHeading(heading) {

        if (!motionEnabled()) return;

        prepareHeading(heading);

        heading.classList.remove('cine-wave');

        void heading.offsetWidth;

        heading.classList.add('cine-wave');

    }


    /* ===== ANIMATE ACTIVE PAGE ===== */

    function animatePage(useTV = true) {

        if (!motionEnabled()) return;

        const page = document.querySelector(
            '.page.active:not([hidden])'
        );

        if (!page) return;

        if (useTV) {
            playTVTransition();
        }

        page.querySelectorAll(
            '.page-title, .showcase-intro h1'
        ).forEach(animateHeading);

        const heroHeading = page.querySelector(
            '.studio-intro h1'
        );

        if (heroHeading) {

            heroHeading.classList.remove('cine-shimmer');

            void heroHeading.offsetWidth;

            heroHeading.classList.add('cine-shimmer');

        }

    }


    /* ===== NAVIGATION ===== */

    window.addEventListener('hashchange', () => {

        if (location.hash === '#dashboardMain') return;

        animatePage(true);

    });


    /* ===== AFTER SPLASH SCREEN ===== */

    const splash = document.getElementById('splash');

    if (!splash || splash.hidden) {

        animatePage(false);

    } else {

        const observer = new MutationObserver(() => {

            if (splash.hidden) {

                observer.disconnect();

                animatePage(false);

            }

        });

        observer.observe(splash, {
            attributes: true,
            attributeFilter: ['hidden']
        });

    }


    /* ===== MOTION ON/OFF ===== */

    function stopAnimations() {

        if (motionEnabled()) return;

        clearTimeout(transitionTimer);

        transition.classList.remove('is-playing');

        document.querySelectorAll(
            '.cine-wave, .cine-shimmer'
        ).forEach(element => {

            element.classList.remove(
                'cine-wave',
                'cine-shimmer'
            );

        });

    }

    document.getElementById('motionBtn')
        ?.addEventListener('click', stopAnimations);

    reducedMotion.addEventListener?.(
        'change',
        stopAnimations
    );

})();