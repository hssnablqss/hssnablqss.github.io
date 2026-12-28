(() => {

    const projects = window.PORTFOLIO_DATA?.projects || [];
    const modal = document.getElementById('detailModal');
    const body = document.getElementById('detailBody');
    const title = document.getElementById('detailTitle');

    if (!modal || !body || !title) return;

    projects.forEach(p => p.video = '');

    const styles = document.createElement('style');

    styles.textContent = `

        /* KEEP POPUP WITHIN VIEWPORT */

        #detailModal.smooth-laptop .dialog {
            width: min(850px, 100%) !important;
            max-width: 100%;
            min-width: 0;
            box-sizing: border-box;
            overflow-x: hidden;
        }

        #detailModal .smooth-project > .modal-media,
        #detailModal.smooth-laptop #mediaZoom,
        .smooth-project .preview-toolbar[hidden],
        .smooth-project .preview-thumb[hidden] {
            display: none !important;
        }

        /* BACKGROUND */

        .smooth-stage {
            width: 100%;
            box-sizing: border-box;
            display: grid;
            place-items: center;
            padding: 30px 10px 42px;
            overflow: hidden;
            border-radius: 14px;

            background: radial-gradient(
                ellipse at center,
                #eff7ff,
                #bdd6f0
            );
        }

        body.dark .smooth-stage {
            background: radial-gradient(
                ellipse at center,
                #315f99,
                #09192d
            );
        }

        /* MACBOOK FRAME */

        .smooth-frame {
            position: relative;
            width: min(78%, 650px);
            box-sizing: border-box;
            padding: 12px 8px 9px;
            background: #101419;
            border: 2px solid #87939f;
            border-radius: 14px 14px 4px 4px;
            box-shadow: 0 15px 25px #0004;
        }

        /* CAMERA */

        .smooth-frame::before {
            content: '';
            position: absolute;
            top: 4px;
            left: 50%;
            width: 4px;
            height: 4px;
            border-radius: 50%;
            background: #8493a1;
            transform: translateX(-50%);
        }

        /* SILVER BASE */

        .smooth-frame::after {
            content: '';
            position: absolute;
            left: 50%;
            bottom: -10px;
            width: 112%;
            height: 10px;

            transform: translateX(-50%);

            background: linear-gradient(
                #eff2f5,
                #aeb6c0,
                #586574
            );

            border-radius: 2px 2px 30px 30px;
            box-shadow: 0 8px 15px #0004;
        }

        /* BROWSER HEADER */

        .smooth-header {
            height: 24px;

            background:
                radial-gradient(circle at 12px 12px,
                    #ff5f57 3.5px, transparent 4px),

                radial-gradient(circle at 25px 12px,
                    #febc2e 3.5px, transparent 4px),

                radial-gradient(circle at 38px 12px,
                    #28c840 3.5px, transparent 4px),

                #242830;
        }

        /* FIXED LAPTOP SCREEN */

        .smooth-screen {
            display: block;
            position: relative;
            width: 100%;
            aspect-ratio: 16 / 9;
            background: #09101c;
            overflow: hidden;
            border-radius: 0 0 2px 2px;
        }

        /* SMOOTH CROSSFADE */

        #detailModal .smooth-screen img {
            position: absolute !important;
            inset: 0 !important;

            width: 100% !important;
            height: 100% !important;

            object-fit: contain !important;
            transform: none !important;

            opacity: 0;
            transition: opacity .4s ease-in-out;
            pointer-events: none;
        }

        #detailModal .smooth-screen img.visible {
            opacity: 1;
        }

        .smooth-status {
            position: absolute;
            inset: 0;
            display: grid;
            place-items: center;
            color: #dbeafe;
        }

        .smooth-status[hidden] {
            display: none;
        }

        body.motion-paused .smooth-screen img {
            transition: none !important;
        }

        @media (prefers-reduced-motion: reduce) {
            #detailModal .smooth-screen img {
                transition: none !important;
            }
        }

    `;

    document.head.append(styles);

    let active = null;

    const reduced = matchMedia(
        '(prefers-reduced-motion: reduce)'
    );

    const motion = () =>
        !reduced.matches &&
        !document.body.classList.contains('motion-paused');

    function create(tag, cls) {
        const element = document.createElement(tag);
        element.className = cls;
        return element;
    }

    /* PRELOAD SCREENSHOTS */

    async function preload(path) {

        const img = new Image();

        const ok = await new Promise(resolve => {
            img.onload = () => resolve(true);
            img.onerror = () => resolve(false);
            img.src = path;
        });

        if (!ok) return null;

        try {
            await img.decode();
        } catch {}

        img.alt = '';
        img.draggable = false;

        return { path, img };
    }

    function stop() {

        if (active) {
            clearInterval(active.timer);
            clearTimeout(active.finish);
        }

        active = null;

        modal.classList.remove('smooth-laptop');
    }

    async function setup() {

        if (modal.hidden) {
            stop();
            return;
        }

        const preview = body.querySelector('.project-preview');
        const toolbar = preview?.querySelector('.preview-toolbar');
        const media = preview?.querySelector('.modal-media');

        if (!toolbar || !media) {
            stop();
            return;
        }

        if (active?.preview === preview) return;

        stop();

        const project = projects.find(
            p => p.name === title.textContent.trim()
        );

        if (!project) return;

        const session = {
            preview,
            timer: 0,
            finish: 0
        };

        active = session;

        const alive = () =>
            active === session &&
            !modal.hidden &&
            preview.isConnected;

        /* CREATE LAPTOP ONLY ONCE */

        const stage = create('div', 'smooth-stage');
        const frame = create('div', 'smooth-frame');
        const header = create('div', 'smooth-header');
        const screen = create('a', 'smooth-screen');

        screen.target = '_blank';
        screen.rel = 'noopener noreferrer';

        screen.setAttribute(
            'aria-label',
            'Open full-size project screenshot'
        );

        const status = create('span', 'smooth-status');

        status.textContent = 'Loading screenshots…';

        screen.append(status);
        frame.append(header, screen);
        stage.append(frame);

        media.after(stage);

        preview.classList.add('smooth-project');
        modal.classList.add('smooth-laptop');

        if (!toolbar.querySelector('.preview-live')) {
            toolbar.hidden = true;
        } else {
            const modes = toolbar.querySelector('.preview-modes');

            if (modes) modes.hidden = true;
        }

        const paths = [...new Set(
            (project.screenshots?.length
                ? project.screenshots
                : [project.img]).filter(Boolean)
        )];

        let slides = (
            await Promise.all(paths.map(preload))
        ).filter(Boolean);

        if (!slides.length && project.img) {

            const cover = await preload(project.img);

            if (cover) slides = [cover];
        }

        if (!alive()) return;

        const thumbs = [
            ...preview.querySelectorAll('.preview-thumb')
        ];

        let current = 0;
        let busy = false;

        function sync() {

            screen.href = slides[current].path;

            thumbs.forEach(button => {

                const src = button.querySelector('img')
                    ?.getAttribute('src');

                button.setAttribute(
                    'aria-pressed',
                    String(src === slides[current].path)
                );
            });
        }

        /* CROSSFADE WITHOUT RECREATING LAPTOP */

        function show(index) {

            if (
                !alive() ||
                busy ||
                index === current ||
                !slides[index]
            ) return;

            const old = slides[current].img;
            const incoming = slides[index].img;

            old.style.zIndex = '1';
            incoming.style.zIndex = '2';

            incoming.classList.add('visible');

            current = index;

            sync();

            busy = true;

            const complete = () => {

                old.classList.remove('visible');

                old.style.zIndex = '0';

                busy = false;
            };

            if (motion()) {

                session.finish = setTimeout(complete, 420);

            } else {

                complete();
            }
        }

        /* CLICKABLE THUMBNAILS */

        thumbs.forEach(button => {

            const path = button.querySelector('img')
                ?.getAttribute('src');

            const index = slides.findIndex(
                slide => slide.path === path
            );

            button.hidden = index < 0;

            if (index >= 0) {

                const number = button.querySelector(
                    '.preview-thumb-number'
                );

                if (number) {
                    number.textContent = index + 1;
                }

                button.onclick = () => show(index);
            }

        });

        if (!slides.length) {

            status.textContent = 'Screenshots not available.';

            return;
        }

        slides.forEach(slide => screen.append(slide.img));

        slides[0].img.classList.add('visible');

        status.hidden = true;

        sync();

        /* AUTOMATIC SLIDESHOW */

        if (slides.length > 1) {

            session.timer = setInterval(() => {

                if (alive() && !document.hidden && motion()) {

                    show((current + 1) % slides.length);

                }

            }, 2200);
        }
    }

    new MutationObserver(setup).observe(body, {
        childList: true
    });

    new MutationObserver(setup).observe(modal, {
        attributes: true,
        attributeFilter: ['hidden']
    });

    setup();

})();

/* Keep original project covers permanently */

(() => {
    const projects = window.PORTFOLIO_DATA.projects;

    function restoreCovers() {

        document.querySelectorAll('.proj-card').forEach(card => {

            const name = card.querySelector('.proj-name')
                ?.textContent.trim();

            const project = projects.find(p => p.name === name);

            if (!project) return;

            const visual = card.querySelector('.proj-visual');
            const image = visual?.querySelector(':scope > img');

            if (image && image.getAttribute('src') !== project.img) {
                image.src = project.img;
            }

            visual?.querySelectorAll(
                '.project-laptop, .hb-laptop-preview, .fx-preview'
            ).forEach(element => element.remove());

        });
    }

    ['featuredGrid', 'projGrid'].forEach(id => {

        const grid = document.getElementById(id);

        if (!grid) return;

        new MutationObserver(restoreCovers).observe(grid, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['src']
        });
    });

    restoreCovers();

})();