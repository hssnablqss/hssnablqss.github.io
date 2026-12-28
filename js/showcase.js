(() => {

    const data = window.PORTFOLIO_DATA;
    const $ = id => document.getElementById(id);

    /* ===== SKILLS ===== */

    function skillChip(skill) {
        const chip = document.createElement('div');
        chip.className = 'tool-chip';

        const icon = document.createElement('span');
        icon.className = 'tool-icon';
        icon.textContent = skill[2];

        if (skill[4]) {
            const img = document.createElement('img');

            img.src =
                'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/'
                + skill[4];

            img.alt = '';

            img.onload = () => icon.replaceChildren(img);
        }

        const name = document.createElement('span');
        name.textContent = skill[0];

        chip.append(icon, name);

        return chip;
    }

    const categories = [
        ...new Set(data.skills.map(s => s[1]))
    ];

    function renderToolkit(category = 'All') {

        const grid = $('skillsGrid');
        grid.replaceChildren();

        categories
            .filter(c => category === 'All' || c === category)
            .forEach(c => {

                const group = document.createElement('section');
                group.className = 'card toolkit-group';

                const title = document.createElement('h2');
                title.textContent = c;

                const tools = document.createElement('div');
                tools.className = 'toolkit-list';

                data.skills
                    .filter(s => s[1] === c)
                    .forEach(s => tools.append(skillChip(s)));

                group.append(title, tools);
                grid.append(group);
            });
    }

    $('skillFilters').replaceChildren();

    ['All', ...categories].forEach(category => {

        const button = document.createElement('button');

        button.type = 'button';
        button.className = 'filter';
        button.textContent = category;

        button.setAttribute(
            'aria-pressed',
            String(category === 'All')
        );

        if (category === 'All') {
            button.classList.add('active');
        }

        button.onclick = () => {

            [...$('skillFilters').children].forEach(b => {
                b.classList.toggle('active', b === button);
                b.setAttribute(
                    'aria-pressed',
                    String(b === button)
                );
            });

            renderToolkit(category);
        };

        $('skillFilters').append(button);
    });

    renderToolkit();

    $('featuredSkills').replaceChildren();

    data.skills.slice(0, 8).forEach(skill => {
        $('featuredSkills').append(skillChip(skill));
    });


    /* ===== CGPA SWITCHING ===== */

    const results = {
        diploma: '3.57',
        degree: '3.63'
    };

    document.querySelectorAll('[data-education]')
        .forEach(button => {

            button.addEventListener('click', () => {

                const cgpa = results[button.dataset.education];

                $('educationCgpa').textContent = cgpa;

                $('educationRing').style.setProperty(
                    '--value',
                    (Number(cgpa) / 4 * 100) + '%'
                );

            });

        });


    /* ===== CERTIFICATES ===== */

    const modal = $('certificateModal');

    (data.certificates || []).forEach(cert => {

        const button = document.createElement('button');

        button.type = 'button';
        button.className = 'certificate-button';

        const image = document.createElement('img');
        image.src = cert.image;
        image.alt = cert.title;

        const title = document.createElement('strong');
        title.textContent = cert.title;

        const issuer = document.createElement('small');
        issuer.textContent = cert.issuer;

        button.append(image, title, issuer);

        button.onclick = () => {

            $('certificateTitle').textContent = cert.title;
            $('certificateIssuer').textContent = cert.issuer;

            $('certificateDescription').textContent =
                cert.description;

            $('certificateImage').src = cert.image;


            modal.showModal();
        };

        $('certificateGrid').append(button);
    });

    $('closeCertificate').onclick = () => modal.close();

    modal.addEventListener('click', event => {
        if (event.target === modal) modal.close();
    });

})();