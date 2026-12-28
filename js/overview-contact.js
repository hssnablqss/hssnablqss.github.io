(() => {

    const styles = document.createElement('style');

    styles.textContent = `

        /* CONTACT LAYOUT */

        #contact .contact-grid {
            align-items: stretch !important;
        }

        #contact .contact-social-card {
            display: flex;
            flex-direction: column;
        }

        #contact .contact-links {
            display: grid !important;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 14px;
            flex: 1;
        }

        #contact .contact-links a {
            position: relative;
            display: flex !important;
            flex-direction: column;
            align-items: flex-start;
            justify-content: center;

            gap: 9px;
            padding: 20px !important;
            min-height: 115px;

            border-radius: 15px !important;

            background: linear-gradient(
                145deg,
                #e0edff,
                #f6faff
            ) !important;

            transition: transform .25s, box-shadow .25s;
        }

        #contact .contact-links a::after {
            position: absolute;
            top: 16px;
            right: 16px;
        }

        .contact-link-icon {
            display: grid;
            place-items: center;

            width: 40px;
            height: 40px;

            background: #2563eb;
            color: white;
            border-radius: 11px;
            font-size: 17px;
            font-weight: 700;
        }

        .contact-link-title {
            font-size: 16px;
            font-weight: 700;
        }

        .contact-link-description {
            font-size: 12px;
            color: var(--muted);
        }

        #contact .contact-links a:hover {
            transform: translateY(-4px);
            box-shadow: 0 8px 20px #2563eb25;
            border-color: #60a5fa;
        }

        body.dark #contact .contact-links a {
            background: linear-gradient(
                145deg,
                #193c60,
                #10283f
            ) !important;
        }

        /* INTERNSHIP DETAILS */

        #contact .contact-opportunity {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 14px;
        }

        #contact .contact-opportunity > h2,
        #contact .contact-opportunity > .availability,
        #contact .contact-intro,
        #contact .contact-info-item:first-of-type,
        #contact .contact-info-item:last-child {
            grid-column: 1 / -1;
        }

        #contact .contact-info-item {
            padding: 15px !important;
            border: 1px solid #60a5fa35 !important;
            border-radius: 13px;
            background: #60a5fa0c;
        }

        /* GROUPED TECHNICAL SKILLS */

        #overview #featuredSkills {
            display: flex !important;
            flex-direction: column;
            gap: 18px;
        }

        .overview-skill-group {
            padding-bottom: 13px;
            border-bottom: 1px solid var(--line);
        }

        .overview-skill-group:last-child {
            border-bottom: none;
        }

        .overview-skill-group h3 {
            font-size: 13px;
            margin: 0 0 10px;
            color: var(--muted);
        }

        .overview-skill-items {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
        }

        .overview-skill-chip {
            display: flex;
            align-items: center;
            gap: 8px;

            padding: 9px 12px;
            border-radius: 10px;

            background: #60a5fa18;
            border: 1px solid #60a5fa30;

            font-size: 12px;
            font-weight: 600;

            color: var(--ink);
            transition: .25s ease;
        }

        .overview-skill-chip img {
            width: 22px;
            height: 22px;
            object-fit: contain;
        }

        .overview-skill-chip:hover {
            transform: translateY(-3px);
            border-color: #60a5fa;
            box-shadow: 0 0 15px #60a5fa30;
        }

        @media (max-width: 480px) {
            #contact .contact-links,
            #contact .contact-opportunity {
                grid-template-columns: 1fr;
            }
        }

        body.motion-paused .overview-skill-chip,
        body.motion-paused #contact .contact-links a {
            transition: none;
        }

    `;

    document.head.append(styles);

    /* ENHANCE CONTACT LINKS */

    const contactDetails = [
        ['GH', 'GitHub', 'Explore my repositories'],
        ['in', 'LinkedIn', 'Connect professionally'],
        ['PDF', 'Résumé', 'View my qualifications']
    ];

    document.querySelectorAll('#contact .contact-links a')
        .forEach((link, i) => {

            const detail = contactDetails[i];

            if (!detail) return;

            link.closest('.card')
                ?.classList.add('contact-social-card');

            link.replaceChildren();

            const icon = document.createElement('span');
            icon.className = 'contact-link-icon';
            icon.textContent = detail[0];
            icon.setAttribute('aria-hidden', 'true');

            const title = document.createElement('span');
            title.className = 'contact-link-title';
            title.textContent = detail[1];

            const description = document.createElement('span');
            description.className = 'contact-link-description';
            description.textContent = detail[2];

            link.append(icon, title, description);

        });

    /* ORGANISE EXISTING SKILLS */

    const container = document.getElementById('featuredSkills');

    const skills = window.PORTFOLIO_DATA?.skills || [];

    if (!container) return;

    container.replaceChildren();

    const categories = [
        'Programming',
        'Web Development',
        'AI & Data Analytics',
        'Testing & Systems',
        'Development Tools'
    ];

    categories.forEach(category => {

        const items = skills.filter(skill => skill[1] === category);

        if (!items.length) return;

        const group = document.createElement('div');
        group.className = 'overview-skill-group';

        const heading = document.createElement('h3');
        heading.textContent = category;

        const list = document.createElement('div');
        list.className = 'overview-skill-items';

        items.forEach(skill => {

            const chip = document.createElement('span');
            chip.className = 'overview-skill-chip';

            if (skill[4]) {

                const image = document.createElement('img');

                image.src =
                    'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/'
                    + skill[4];

                image.alt = '';
                image.onerror = () => image.remove();

                chip.append(image);

            }

            chip.append(document.createTextNode(skill[0]));

            list.append(chip);

        });

        group.append(heading, list);
        container.append(group);

    });

})();