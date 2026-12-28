(() => {
    const body = document.body;

    const reduced = matchMedia(
        '(prefers-reduced-motion: reduce)'
    );

    const desktop = matchMedia(
        '(hover: hover) and (pointer: fine)'
    );

    const motion = () =>
        !reduced.matches &&
        !body.classList.contains('motion-paused') &&
        !document.hidden;

    // =============================
    // ANIMATED PROFILE BORDER
    // =============================

    document.querySelectorAll(
        '.about-portrait, .studio-profile .profile-photo'
    ).forEach(photo => {
        const ring = document.createElement('span');
        ring.className = 'fx-profile-border';
        ring.setAttribute('aria-hidden', 'true');
        photo.appendChild(ring);
    });

    // =============================
    // MOUSE SPOTLIGHT
    // =============================

    const spotlight = document.createElement('div');
    spotlight.className = 'fx-spotlight';
    spotlight.setAttribute('aria-hidden', 'true');
    body.appendChild(spotlight);

    document.addEventListener('pointermove', e => {
        if (!motion() || !desktop.matches) return;

        spotlight.style.left = e.clientX + 'px';
        spotlight.style.top = e.clientY + 'px';
        spotlight.style.opacity = '1';

        // 3D project card tilt
        const card = e.target.closest('.proj-card');

        if (card) {
            const rect = card.getBoundingClientRect();

            const x =
                (e.clientX - rect.left) / rect.width - .5;

            const y =
                (e.clientY - rect.top) / rect.height - .5;

            card.classList.add('fx-tilt');

            card.style.setProperty('--fx-rx', `${-y * 10}deg`);
            card.style.setProperty('--fx-ry', `${x * 10}deg`);
        }

        // Magnetic buttons
        const button = e.target.closest('.hero-actions .btn, .showcase-actions .btn');

        if (button) {
            const rect = button.getBoundingClientRect();

            const x = (e.clientX - rect.left - rect.width / 2) * .08;
            const y = (e.clientY - rect.top - rect.height / 2) * .08;

            button.classList.add('fx-magnetic');

            button.style.setProperty(
                '--mag-x', `${Math.max(-5, Math.min(5, x))}px`
            );

            button.style.setProperty(
                '--mag-y', `${Math.max(-5, Math.min(5, y))}px`
            );
        }
    }, { passive: true });

    document.addEventListener('pointerout', e => {
        const card = e.target.closest('.proj-card');

        if (card && !card.contains(e.relatedTarget)) {
            card.classList.remove('fx-tilt');
        }

        const button = e.target.closest('.fx-magnetic');

        if (button && !button.contains(e.relatedTarget)) {
            button.style.setProperty('--mag-x', '0px');
            button.style.setProperty('--mag-y', '0px');
        }

        if (!e.relatedTarget) {
            spotlight.style.opacity = '0';
        }
    });

    // =============================
    // TYPEWRITER ANIMATION
    // =============================

    const roles = [
        'Computer Science Student',
        'Exploring Software Development',
        'Machine Learning & AI',
        'Web Development',
        'Software Testing'
    ];

    const roleElements = [
        document.querySelector('#heroRole'),
        document.querySelector('.showcase-intro h2')
    ].filter(Boolean);

    let roleIndex = 0;
    let letters = 0;
    let deleting = false;

    function typeWriter() {
        if (!motion()) {
            roleElements.forEach(el => {
                el.textContent = roles[0];
                el.classList.remove('fx-typing');
            });

            roleIndex = 0;
            letters = 0;
            deleting = false;

            setTimeout(typeWriter, 400);
            return;
        }

        const word = roles[roleIndex];

        letters += deleting ? -1 : 1;

        roleElements.forEach(el => {
            el.classList.add('fx-typing');
            el.textContent = word.slice(0, letters);
        });

        let delay = deleting ? 35 : 65;

        if (!deleting && letters >= word.length) {
            deleting = true;
            delay = 1800;
        } else if (deleting && letters <= 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            delay = 450;
        }

        setTimeout(typeWriter, delay);
    }

    typeWriter();

    // =============================
    // PROJECT VIDEO PREVIEW
    // =============================

    let activePreview = null;

    function stopPreview() {
        if (!activePreview) return;

        activePreview.pause();
        activePreview.remove();
        activePreview = null;
    }

    document.addEventListener('pointerover', e => {
        if (!motion() || !desktop.matches) return;

        const card = e.target.closest('.proj-card');

        if (!card || card.contains(e.relatedTarget)) return;

        stopPreview();

        const title = card.querySelector('.proj-name')
            ?.textContent.trim();

        const project = window.PORTFOLIO_DATA
            ?.projects?.find(p => p.name === title);

        if (!project?.video) return;

        const visual = card.querySelector('.proj-visual');

        if (!visual) return;

        const video = document.createElement('video');

        video.className = 'fx-preview';
        video.muted = true;
        video.loop = true;
        video.playsInline = true;
        video.preload = 'metadata';

        video.setAttribute('aria-hidden', 'true');

        activePreview = video;
        visual.appendChild(video);
        video.src = project.video;

        video.play().then(() => {
            if (activePreview === video) {
                video.classList.add('playing');
            }
        }).catch(() => {
            if (activePreview === video) stopPreview();
        });

        video.addEventListener('error', () => {
            if (activePreview === video) stopPreview();
        });
    });

    document.addEventListener('pointerout', e => {
        const card = e.target.closest('.proj-card');

        if (card && !card.contains(e.relatedTarget)) {
            stopPreview();
        }
    });

    document.addEventListener('click', e => {
        if (e.target.closest('.proj-card')) stopPreview();
    });

    window.addEventListener('hashchange', stopPreview);
    document.addEventListener('visibilitychange', stopPreview);

    const motionObserver = new MutationObserver(() => {
        if (!motion()) {
            stopPreview();
            spotlight.style.opacity = '0';
        }
    });

    motionObserver.observe(body, {
        attributes: true,
        attributeFilter: ['class']
    });

    reduced.addEventListener?.('change', stopPreview);

    // =============================
    // ANIMATED TIMELINE
    // =============================

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting && motion()) {
                    entry.target.classList.add('fx-timeline-enter');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: .15 });

        document.querySelectorAll(
            '.experience-entry, .timeline-row, .education-card, .achievement-side'
        ).forEach(el => observer.observe(el));
    }

    // =============================
    // INTERNSHIP COUNTDOWN
    // =============================

    const start = Date.UTC(2027, 2, 15);
    const end = Date.UTC(2027, 5, 18);
    const day = 86400000;

    const targets = [
        document.querySelector('.internship-period > div'),
        document.querySelector('.studio-profile .info-rows')
    ].filter(Boolean);

    const counters = targets.map(target => {
        const counter = document.createElement('span');
        counter.className = 'fx-countdown';
        target.appendChild(counter);
        return counter;
    });

    function updateCountdown() {
        const parts = new Intl.DateTimeFormat('en-GB', {
            timeZone: 'Asia/Kuala_Lumpur',
            year: 'numeric',
            month: 'numeric',
            day: 'numeric'
        }).formatToParts(new Date());

        const get = key =>
            Number(parts.find(p => p.type === key).value);

        const today = Date.UTC(
            get('year'), get('month') - 1, get('day')
        );

        const remaining = Math.round((start - today) / day);

        let message;

        if (remaining > 0) {
            message = `${remaining} day${remaining === 1 ? '' : 's'} until internship period`;
        } else if (today <= end) {
            message = 'Internship period is ongoing';
        } else {
            message = 'Internship period has ended';
        }

        counters.forEach(counter => {
            counter.textContent = message;
        });
    }

    updateCountdown();
    setInterval(updateCountdown, 60000);

})();
// Education details switching

(() => {

    const card = document.getElementById('educationCard');

    if (!card) return;

    const diploma = card.querySelector('.diploma-details');
    const degree = card.querySelector('.degree-details');

    function showDetails(type) {

        if (diploma) {
            diploma.hidden = type !== 'diploma';

            diploma.style.setProperty(
                'display',
                type === 'diploma' ? 'block' : 'none',
                'important'
            );
        }

        if (degree) {
            degree.hidden = type !== 'degree';

            degree.style.setProperty(
                'display',
                type === 'degree' ? 'block' : 'none',
                'important'
            );
        }
    }

    card.querySelectorAll('[data-education]').forEach(button => {

        button.addEventListener('click', () => {
            showDetails(button.dataset.education);
        });

    });

    const selected = card.querySelector(
        '[data-education][aria-pressed="true"]'
    );

    showDetails(selected?.dataset.education || 'degree');

})();

