(() => {

    const styles = document.createElement('style');

    styles.textContent = `

        .smooth-stage {
            position: relative !important;
            isolation: isolate;
            overflow: hidden;
        }

        .smooth-frame {
            position: relative;
            z-index: 2;
        }

        .project-stage-effects {
            position: absolute;
            inset: 0;
            overflow: hidden;
            pointer-events: none;
            z-index: 0;

            --mx: 50%;
            --my: 50%;

            background:
                radial-gradient(
                    circle at var(--mx) var(--my),
                    #60a5fa66,
                    transparent 45%
                ),
                linear-gradient(
                    135deg,
                    #dbeafe,
                    #e0e7ff,
                    #cffafe
                );
        }

        body.dark .project-stage-effects {
            background:
                radial-gradient(
                    circle at var(--mx) var(--my),
                    #3b82f655,
                    transparent 45%
                ),
                linear-gradient(
                    135deg,
                    #071426,
                    #153458,
                    #10223b
                );
        }

        /* Animated aurora */

        .project-stage-effects::before {
            content: '';
            position: absolute;
            inset: -20%;

            background:
                radial-gradient(
                    ellipse at 15% 30%,
                    #38bdf855,
                    transparent 35%
                ),
                radial-gradient(
                    ellipse at 85% 60%,
                    #a78bfa55,
                    transparent 35%
                ),
                radial-gradient(
                    ellipse at 50% 90%,
                    #fbbf2450,
                    transparent 30%
                );

            filter: blur(25px);

            animation: projectAurora 8s ease-in-out infinite alternate;
        }

        /* Subtle grid */

        .project-stage-effects::after {
            content: '';
            position: absolute;
            inset: 0;

            background-image:
                linear-gradient(#60a5fa20 1px, transparent 1px),
                linear-gradient(90deg, #60a5fa20 1px, transparent 1px);

            background-size: 35px 35px;
        }

        /* Colourful four-point stars */

        .project-sparkle {
            position: absolute;

            width: var(--size);
            height: var(--size);

            background: var(--color);

            clip-path: polygon(
                50% 0%,
                62% 38%,
                100% 50%,
                62% 62%,
                50% 100%,
                38% 62%,
                0% 50%,
                38% 38%
            );

            animation: projectFloat
                var(--duration) ease-in-out infinite;

            animation-delay: var(--delay);
        }

        @keyframes projectAurora {
            from {
                transform: translate(-4%, -3%) scale(1);
            }

            to {
                transform: translate(4%, 3%) scale(1.15);
            }
        }

        @keyframes projectFloat {
            0%, 100% {
                transform: translateY(0) scale(.75);
                opacity: .55;
            }

            50% {
                transform: translateY(-22px) scale(1.2);
                opacity: 1;
            }
        }

        body.motion-paused .project-sparkle,
        body.motion-paused .project-stage-effects::before {
            animation: none !important;
        }

        @media (prefers-reduced-motion: reduce) {
            .project-sparkle,
            .project-stage-effects::before {
                animation: none !important;
            }
        }

        /* Interactive case study background */

            #detailModal .project-case-study {
                position: relative;
                isolation: isolate;
                overflow: hidden;
                border-radius: 20px;
            }

            .project-case-study .case-study-heading,
            .project-case-study .case-study-grid {
                position: relative;
                z-index: 2;
            }

            #detailModal .project-case-study .case-study-card {
                background: #ffffffd9 !important;
                backdrop-filter: blur(8px);
            }

            body.dark #detailModal .project-case-study .case-study-card {
                background: #152d48cf !important;
                backdrop-filter: blur(8px);
            }

    `;

    document.head.appendChild(styles);

    const colors = [
        '#38BDF8',
        '#FF5277',
        '#EAB308',
        '#A78BFA',
        '#10B981',
        '#F472B6',
        '#FB923C'
    ];

    function enhanceBackground() {

        document.querySelectorAll(
            '.smooth-stage, .project-case-study'
        ).forEach(stage => {

            if (stage.querySelector('.project-stage-effects')) return;

            const effects = document.createElement('div');

            effects.className = 'project-stage-effects';
            effects.setAttribute('aria-hidden', 'true');

            for (let i = 0; i < 35; i++) {

                const star = document.createElement('span');

                star.className = 'project-sparkle';

                star.style.left = Math.random() * 100 + '%';
                star.style.top = Math.random() * 100 + '%';

                star.style.setProperty(
                    '--color',
                    colors[i % colors.length]
                );

                star.style.setProperty(
                    '--size',
                    4 + Math.random() * 9 + 'px'
                );

                star.style.setProperty(
                    '--duration',
                    3 + Math.random() * 5 + 's'
                );

                star.style.setProperty(
                    '--delay',
                    -Math.random() * 5 + 's'
                );

                effects.appendChild(star);
            }

            stage.append(effects);

            /* Lighting follows the cursor */

            stage.addEventListener('pointermove', e => {

                if (
                    document.body.classList.contains('motion-paused') ||
                    matchMedia('(prefers-reduced-motion: reduce)').matches
                ) return;

                const rect = stage.getBoundingClientRect();

                effects.style.setProperty(
                    '--mx',
                    ((e.clientX - rect.left) / rect.width) * 100 + '%'
                );

                effects.style.setProperty(
                    '--my',
                    ((e.clientY - rect.top) / rect.height) * 100 + '%'
                );

            });

            stage.addEventListener('pointerleave', () => {
                effects.style.setProperty('--mx', '50%');
                effects.style.setProperty('--my', '50%');
            });

        });
    }

    const body = document.getElementById('detailBody');

    if (!body) return;

    new MutationObserver(enhanceBackground).observe(body, {
        childList: true,
        subtree: true
    });

    enhanceBackground();

})();