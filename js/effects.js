/*
 * Interactive portfolio visual effects.
 * Canvas 2D + CSS + JavaScript.
 */

(() => {

    const $ = id => document.getElementById(id);

    const canvas = $('gameBackdrop');
    const ctx = canvas.getContext('2d');
    const btn = $('motionBtn');
    const pref = matchMedia('(prefers-reduced-motion: reduce)');

    let enabled = !pref.matches;

    try {
        const saved = localStorage.getItem('husna-arcade-motion');

        if (saved !== null && !pref.matches) {
            enabled = saved === 'on';
        }
    } catch {}

    let W = 1;
    let H = 1;
    let dpr = 1;
    let raf = 0;
    let last = 0;
    let t = 0;

    let pointer = { x: .5, y: .5 };
    let smooth = { x: .5, y: .5 };
    let rings = [];

    const clamp = (x, a, b) =>
        Math.max(a, Math.min(b, x));

    // ============================
    // STAR PARTICLES
    // ============================

    let seed = 4813;

    const random = () => {
        seed = (seed * 1664525 + 1013904223) >>> 0;
        return seed / 4294967296;
    };

    const particles = Array.from(
        { length: 105 },
        () => ({
            x: random(),
            y: random(),
            r: .7 + random() * 1.8,
            phase: random() * Math.PI * 2,
            speed: .10 + random() * .32
        })
    );

    const waveLanes = [
        { y: .26, amp: .069, speed: .52 },
        { y: .73, amp: .10, speed: -.44 }
    ];

    // ============================
    // CANVAS RESIZE
    // ============================

    function resize() {
        W = window.innerWidth;
        H = window.innerHeight;

        dpr = Math.min(window.devicePixelRatio || 1, 1.6);

        canvas.width = Math.round(W * dpr);
        canvas.height = Math.round(H * dpr);

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        paint(t);
    }

    // ============================
    // BACKGROUND GRID
    // ============================

    function grid(dark) {
        const horizon = H * .68;

        ctx.save();
        ctx.globalAlpha = dark ? .24 : .18;

        const grad = ctx.createLinearGradient(
            0, horizon, 0, H
        );

        grad.addColorStop(0, 'rgba(93,137,255,0)');
        grad.addColorStop(1, dark ? '#56b8d0' : '#5895f6');

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1;

        const center = W * (.5 + (smooth.x - .5) * .055);
        const span = W * 1.5;

        for (let k = -13; k <= 13; k++) {
            ctx.beginPath();

            ctx.moveTo(
                center + (k / 13) * W * .07,
                horizon
            );

            ctx.lineTo(center + k * span / 13, H);
            ctx.stroke();
        }

        for (let i = 0; i < 12; i++) {
            const u = i / 11;
            const y = horizon + (H - horizon) * u * u;

            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(W, y);
            ctx.stroke();
        }

        ctx.restore();
    }

    // ============================
    // SHARED WAVE POSITION
    // ============================

    function waveY(u, time, lane, j, offset) {
        return H * lane.y + offset
            + Math.sin(
                u * 7.8 + time * lane.speed + j * 1.7
            ) * H * lane.amp

            + Math.cos(
                u * 12.4 - time * .26 + j
            ) * H * .027

            + (smooth.y - .5) * 16;
    }

    // ============================
    // BLUE BACKGROUND WAVES
    // ============================

    function wave(time, dark) {

        ctx.save();

        waveLanes.forEach((lane, j) => {

            const n = W < 650 ? 11 : 20;

            for (let i = 0; i < n; i++) {

                const offset =
                    (i / (n - 1) - .5) * H * .125;

                ctx.strokeStyle = dark
                    ? 'rgba(80,160,255,.15)'
                    : 'rgba(37,99,235,.25)';

                ctx.lineWidth = i % 4 === 0 ? 1.3 : .7;

                ctx.beginPath();

                for (let x = -20; x <= W + 20; x += 9) {

                    const y = waveY(
                        x / W,
                        time,
                        lane,
                        j,
                        offset
                    );

                    if (x === -20) {
                        ctx.moveTo(x, y);
                    } else {
                        ctx.lineTo(x, y);
                    }
                }

                ctx.stroke();
            }
        });

        ctx.restore();
    }

    // ============================
    // FOUR-POINT STAR SHAPE
    // ============================

    function drawSpark(x, y, size, color, alpha) {

        ctx.globalAlpha = alpha;
        ctx.fillStyle = color;
        ctx.shadowColor = color;
        ctx.shadowBlur = 12;

        ctx.beginPath();

        ctx.moveTo(x, y - size);

        ctx.quadraticCurveTo(
            x + size * .15,
            y - size * .15,
            x + size,
            y
        );

        ctx.quadraticCurveTo(
            x + size * .15,
            y + size * .15,
            x,
            y + size
        );

        ctx.quadraticCurveTo(
            x - size * .15,
            y + size * .15,
            x - size,
            y
        );

        ctx.quadraticCurveTo(
            x - size * .15,
            y - size * .15,
            x,
            y - size
        );

        ctx.closePath();
        ctx.fill();
    }

    // ============================
    // COLOURFUL TRAVELLING STARS
    // ============================

    function stars(time, dark) {

        const colors = dark
            ? [
                '#FF5277', // Red
                '#38BDF8', // Blue
                '#FFD700', // Yellow
                '#A78BFA', // Purple
                '#34D399', // Green
                '#F472B6', // Pink
                '#FB923C', // Orange
                '#FFFFFF'  // White
            ]
            : [
                '#E11D48',
                '#0284C7',
                '#D99B00',
                '#9333EA',
                '#059669',
                '#DB2777',
                '#EA580C',
                '#2563EB'
            ];

        ctx.save();

        particles.forEach((p, i) => {

            const j = i % waveLanes.length;
            const lane = waveLanes[j];

            const direction = j === 0 ? 1 : -1;

            const speed = .015 + p.speed * .065;

            const u = (
                (p.x + time * speed * direction) % 1 + 1
            ) % 1;

            const x = u * W;

            const n = W < 650 ? 11 : 20;

            const strand = Math.floor(p.y * n);

            const offset =
                (strand / (n - 1) - .5) * H * .125;

            const y = waveY(u, time, lane, j, offset);

            const sparkle =
                .8 + .3 * Math.sin(time * 2 + p.phase);

            // Larger stars in light mode
            const size =
                p.r * (dark ? 2.5 : 3) * sparkle;

            const fade = Math.min(
                1,
                u * 18,
                (1 - u) * 18
            );

            drawSpark(
                x,
                y,
                size,
                colors[i % colors.length],
                fade * .95
            );
        });

        shootingStar(time, dark);

        ctx.restore();
    }

    // ============================
    // SHOOTING STARS
    // ============================

    function shootingStar(time, dark) {

        // One shooting star every 7 seconds
        const cycle = time % 7;

        if (cycle >= 2) return;

        const u = cycle / 2;

        const j = Math.floor(time / 7) % waveLanes.length;

        const lane = waveLanes[j];

        const color = dark ? '#9EEBFF' : '#2563EB';

        const fade = Math.min(
            1,
            u * 15,
            (1 - u) * 15
        );

        ctx.save();

        ctx.shadowColor = color;
        ctx.shadowBlur = 8;
        ctx.strokeStyle = color;

        // Glowing curved trail
        for (let k = 1; k <= 22; k++) {

            const tail = u - k * .004;

            if (tail < 0) continue;

            const next = tail + .004;

            ctx.globalAlpha =
                (1 - k / 23) * .7 * fade;

            ctx.lineWidth =
                1 + (1 - k / 23) * 2;

            ctx.beginPath();

            ctx.moveTo(
                tail * W,
                waveY(tail, time, lane, j, 0)
            );

            ctx.lineTo(
                next * W,
                waveY(next, time, lane, j, 0)
            );

            ctx.stroke();
        }

        // Shooting star head
        drawSpark(
            u * W,
            waveY(u, time, lane, j, 0),
            8,
            color,
            fade
        );

        ctx.restore();
    }

    // ============================
    // CLICK RIPPLE EFFECT
    // ============================

    function pulse(time, dark) {

        rings = rings.filter(
            r => time - r.start < .9
        );

        for (const r of rings) {

            const u = clamp(
                (time - r.start) / .9,
                0,
                1
            );

            ctx.beginPath();

            ctx.arc(
                r.x,
                r.y,
                10 + u * 165,
                0,
                Math.PI * 2
            );

            ctx.strokeStyle =
                'rgba(130,210,255,' +
                ((1 - u) * (dark ? .64 : .32)) +
                ')';

            ctx.lineWidth = 1.5;

            ctx.stroke();
        }
    }

    // ============================
    // RENDER BACKGROUND
    // ============================

    function paint(time) {

        ctx.clearRect(0, 0, W, H);

        const dark =
            document.body.classList.contains('dark');

        grid(dark);
        wave(time, dark);
        stars(time, dark);
        pulse(time, dark);
    }

    // ============================
    // ANIMATION LOOP
    // ============================

    function frame(now) {

        if (!enabled || document.hidden) {
            raf = 0;
            return;
        }

        raf = requestAnimationFrame(frame);

        // Approximately 30 FPS
        if (now - last < 32) return;

        const dt = last
            ? Math.min(.06, (now - last) / 1000)
            : .033;

        last = now;

        t += dt;

        smooth.x += (pointer.x - smooth.x) * .08;
        smooth.y += (pointer.y - smooth.y) * .08;

        paint(t);
    }

    function run() {

        if (!enabled || document.hidden || raf) return;

        last = 0;

        raf = requestAnimationFrame(frame);
    }

    // ============================
    // MOTION BUTTON
    // ============================

    function sync() {

        document.body.classList.toggle(
            'motion-paused',
            !enabled
        );

        btn.setAttribute(
            'aria-pressed',
            String(enabled)
        );

        btn.setAttribute(
            'aria-label',
            enabled
                ? 'Pause visual effects'
                : 'Enable visual effects'
        );

        btn.title = enabled
            ? 'Pause visual effects'
            : 'Enable visual effects';

        const label = btn.querySelector('.motion-label');

        if (label) {
            label.textContent = enabled
                ? 'Motion on'
                : 'Motion off';
        }

        if (!enabled) {

            if (raf) cancelAnimationFrame(raf);

            raf = 0;
            rings = [];

            paint(t);

        } else {
            run();
        }
    }

    btn.addEventListener('click', () => {

        enabled = !enabled;

        try {
            localStorage.setItem(
                'husna-arcade-motion',
                enabled ? 'on' : 'off'
            );
        } catch {}

        sync();
    });

    // ============================
    // WINDOW EVENTS
    // ============================

    window.addEventListener(
        'resize',
        resize,
        { passive: true }
    );

    document.addEventListener('visibilitychange', () => {

        if (document.hidden && raf) {

            cancelAnimationFrame(raf);
            raf = 0;

        } else {
            run();
        }
    });

    pref.addEventListener?.('change', e => {

        if (e.matches) enabled = false;

        sync();
    });

    // ============================
    // MOUSE PARALLAX
    // ============================

    document.addEventListener('pointermove', e => {

        pointer.x = e.clientX / Math.max(1, W);

        pointer.y = e.clientY / Math.max(1, H);

    }, { passive: true });

    // ============================
    // INTERACTIVE CLICK EFFECT
    // ============================

    document.addEventListener('pointerdown', e => {

        if (!enabled) return;

        rings.push({
            x: e.clientX,
            y: e.clientY,
            start: t
        });

        if (rings.length > 6) rings.shift();

        const control = e.target.closest(
            '.btn,.nav-link,.proj-card,.gallery-card,' +
            '.filter,.mini-gallery button,.edu-stage,' +
            '.icon-button,.studio-metric'
        );

        if (!control || control.disabled) return;

        const box = control.getBoundingClientRect();

        const diameter =
            Math.hypot(box.width, box.height) * 2;

        const wave = document.createElement('span');

        wave.className = 'effect-wave';

        wave.setAttribute('aria-hidden', 'true');

        Object.assign(wave.style, {
            left: (e.clientX - box.left) + 'px',
            top: (e.clientY - box.top) + 'px',
            width: diameter + 'px',
            height: diameter + 'px'
        });

        control.classList.add('wave-target');

        control.append(wave);

        setTimeout(() => wave.remove(), 730);

    }, { passive: true });

    // ============================
    // DARK / LIGHT MODE
    // ============================

    $('themeBtn')?.addEventListener('click', () => {

        paint(t);
    });

    // ============================
    // EDUCATION TIMELINE
    // ============================

    const eduButtons = [
        ...document.querySelectorAll('[data-education]')
    ];

    const education = {

        diploma: {
            title: 'Diploma overview',
            status: 'Completed',
            desc:
                'Completed my Diploma in Computer Science ' +
                'with a CGPA of 3.57, including practical ' +
                'IT internship experience at Manis FM.'
        },

        degree: {
            title: 'Degree overview',
            status: 'Ongoing',
            desc:
                'Currently pursuing my degree in Computer ' +
                'Science at UiTM. Entered Semester 3 through ' +
                'credit transfer from my Diploma in Computer Science.'
        }

    };

    function selectEducation(key) {

        const item = education[key];

        if (!item) return;

        eduButtons.forEach(b => {

            b.setAttribute(
                'aria-pressed',
                String(b.dataset.education === key)
            );
        });

        const title = $('educationTitle');
        const status = $('educationStatus');
        const description = $('educationDescription');

        if (title) title.textContent = item.title;

        if (status) {

            status.textContent = item.status;

            status.classList.toggle(
                'ongoing',
                key === 'degree'
            );
        }

        if (description) {
            description.textContent = item.desc;
        }
    }

    eduButtons.forEach(b => {

        b.onclick = () =>
            selectEducation(b.dataset.education);
    });

    selectEducation('degree');

    function chartEnter() {

        if (location.hash === '#about' && enabled) {

            const card = $('educationCard');

            if (!card) return;

            card.classList.remove('chart-enter');

            void card.offsetWidth;

            card.classList.add('chart-enter');
        }
    }

    window.addEventListener('hashchange', chartEnter);

    chartEnter();

    // ============================
    // INITIALIZE
    // ============================

    resize();
    sync();

})();