import { projects } from './projects-data.js';

(() => {
    const greeting = document.querySelector('[data-hero-greeting]');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (greeting && !reducedMotion.matches) {
        const greetings = [
            ['Hello', 'en'], ['Selamat sejahtera', 'ms'], ['你好', 'zh'], ['வணக்கம்', 'ta'],
            ['Bonjour', 'fr'], ['Hallo', 'de'], ['Hola', 'es'], ['Hallo', 'nl'], ['Ciao', 'it'],
            ['Γεια σου', 'el'], ['Hei', 'fi'], ['Hej', 'sv'], ['Hei', 'no'], ['Hej', 'da'],
            ['Halló', 'is'], ['Привет', 'ru'], ['こんにちは', 'ja'], ['안녕하세요', 'ko'],
            ['مرحباً', 'ar'], ['Olá', 'pt']
        ];
        let index = 0;
        window.setInterval(() => {
            index = (index + 1) % greetings.length;
            const [text, language] = greetings[index];
            greeting.classList.remove('is-changing');
            greeting.textContent = `${text},`;
            greeting.lang = language;
            if (language === 'ar') greeting.setAttribute('dir', 'rtl');
            else greeting.removeAttribute('dir');
            // Restart the short entrance transition on each greeting.
            void greeting.offsetWidth;
            greeting.classList.add('is-changing');
        }, 1700);
    }

    const root = document.querySelector('[data-carousel]');
    if (!root) return;

    const experiences = [
        {
            category: "INDUSTRY EXPERIENCE",
            role: "Software Engineering Intern",
            company: "Alfatech · Malaysia",
            period: "AUG 2026 — JAN 2027",

            description:
                "Contributed to the development and enhancement of business applications, focusing on backend functionality, API integration, and operational workflows.",

            points: [
                "Developed and enhanced Laravel-based modules for KCA and TANICART, supporting e-commerce operations and business workflows.",

                "Implemented area- and block-based delivery fee calculation, including address normalization to improve checkout processing.",

                "Enhanced Loyverse POS receipt synchronization and reporting through pagination, query optimization, and queued processing."
            ],

            technologies: [
                "PHP",
                "Laravel",
                "Livewire",
                "MySQL",
                "REST API"
            ]
        },

        {
            category: "ACADEMIC & PERSONAL PROJECTS",
            role: "Software Development Projects",
            company: "Universiti Malaysia Terengganu",
            period: "2024 — PRESENT",

            description:
                "Designed and developed software projects to strengthen backend development, database design, and system architecture skills.",

            points: [
                "Developed Smart Project Milestone Management System (SPMMS), an Agile project management system using Java, JSP, Servlets, and MySQL.",

                "Built CareerIQ using Spring Boot, implementing authentication workflows and JWT-based security.",

                "Applied MVC architecture, REST API development, and relational database design across software development projects."
            ],

            technologies: [
                "Java",
                "Spring Boot",
                "JSP / Servlets",
                "MySQL",
                "JWT"
            ]
        }

        // Add more experience objects here.
        // The pagination will automatically create additional pages.
    ];

    const experiencesPerPage = 2;

    let currentPage = 0;

    const experiencePage = document.getElementById("experiencePage");
    const experienceRange = document.getElementById("experienceRange");
    const pageNumbers = document.getElementById("pageNumbers");
    const prevPage = document.getElementById("prevPage");
    const nextPage = document.getElementById("nextPage");

    function renderExperiences() {
        const totalPages = Math.ceil(
            experiences.length / experiencesPerPage
        );

        const startIndex = currentPage * experiencesPerPage;
        const endIndex = Math.min(
            startIndex + experiencesPerPage,
            experiences.length
        );

        const currentExperiences = experiences.slice(
            startIndex,
            endIndex
        );

        experiencePage.innerHTML = currentExperiences
            .map((experience, index) => {
                const experienceNumber = startIndex + index + 1;

                const pointsHTML = experience.points
                    .map((point, pointIndex) => `
                    <li>
                        <span class="point-number">
                            ${String(pointIndex + 1).padStart(2, "0")}
                        </span>

                        <span class="point-text">
                            ${point}
                        </span>
                    </li>
                `)
                    .join("");

                const technologiesHTML = experience.technologies
                    .map(technology => `
                    <span>${technology}</span>
                `)
                    .join("");

                return `
                <article class="experience-entry">

                    <div class="experience-meta">
                        <span class="experience-index">
                            ${String(experienceNumber).padStart(2, "0")}
                        </span>

                        <span class="experience-category">
                            ${experience.category}
                        </span>
                    </div>

                    <h3 class="experience-role">
                        ${experience.role}
                    </h3>

                    <div class="experience-company">
                        ${experience.company}
                    </div>

                    <div class="experience-company">
                        ${experience.period}
                    </div>

                    <p class="experience-description">
                        ${experience.description}
                    </p>

                    <div class="contribution-heading">
                        SELECTED CONTRIBUTIONS
                    </div>

                    <ul class="experience-points">
                        ${pointsHTML}
                    </ul>

                    <div class="experience-tech">
                        ${technologiesHTML}
                    </div>

                </article>
            `;
            })
            .join("");

        experienceRange.textContent =
            `${String(startIndex + 1).padStart(2, "0")} — ` +
            `${String(endIndex).padStart(2, "0")} / ` +
            `${String(experiences.length).padStart(2, "0")}`;

        prevPage.disabled = currentPage === 0;
        nextPage.disabled = currentPage === totalPages - 1;

        renderPageNumbers(totalPages);
    }

    function renderPageNumbers(totalPages) {
        pageNumbers.innerHTML = "";

        for (let page = 0; page < totalPages; page++) {
            const button = document.createElement("button");

            button.className =
                `page-number ${page === currentPage ? "active" : ""}`;

            button.textContent = String(page + 1).padStart(2, "0");

            button.setAttribute(
                "aria-label",
                `Go to page ${page + 1}`
            );

            button.setAttribute(
                "aria-current",
                page === currentPage ? "page" : "false"
            );

            button.addEventListener("click", () => {
                currentPage = page;
                renderExperiences();
            });

            pageNumbers.appendChild(button);
        }
    }

    prevPage.addEventListener("click", () => {
        if (currentPage > 0) {
            currentPage--;
            renderExperiences();
        }
    });

    nextPage.addEventListener("click", () => {
        const totalPages = Math.ceil(
            experiences.length / experiencesPerPage
        );

        if (currentPage < totalPages - 1) {
            currentPage++;
            renderExperiences();
        }
    });

    renderExperiences();


    const grid = root.querySelector('.project-grid');
    const prev = root.querySelector('[data-prev]');
    const next = root.querySelector('[data-next]');
    const pageLabel = root.querySelector('[data-page]');
    let page = 0;

    const cardMarkup = (project) => {
        const projectUrl = project.link?.trim();
        const missingRepositoryTarget = projectUrl === '#contact' && /repository/i.test(project.linkText || '');
        const projectLinkMarkup = projectUrl && !missingRepositoryTarget
            ? `<a class="project-link" href="${projectUrl}" ${projectUrl.startsWith('#') ? '' : 'target="_blank" rel="noopener noreferrer"'}>${project.linkText || 'View project ↗'}</a>`
            : '';

        return `
    <article class="project">
      <div class="project-top"><span>${project.category}</span><span>${project.number}</span></div>
      <div class="project-title-row"><h3>${project.name}</h3><span class="status ${project.statusClass}">${project.status}</span></div>
      <p class="project-overview">${project.description}</p>
      <div class="project-card-features">
        <h4>Key features</h4>
        <ul class="features">${project.features.map(feature => `<li>${feature}</li>`).join('')}</ul>
      </div>
      <div class="tags">${project.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}</div>
      <div class="project-card-actions">
        <a class="project-details-link" href="project-details.html?project=${encodeURIComponent(project.id)}">Project details <span>↗</span></a>
        ${projectLinkMarkup}
      </div>
    </article>`;
    };

    grid.innerHTML = projects.map(cardMarkup).join('');
    const allCards = Array.from(grid.children);
    let cards = allCards;
    const technologyFilter = document.querySelector('.project-tech-filter');
    const technologySearch = document.querySelector('.project-tech-search');
    const technologySearchButton = document.querySelector('.project-tech-search-button');
    const emptyState = document.querySelector('.project-filter-empty');
    const statusFilters = [...document.querySelectorAll('.project-filter')];
    let activeStatus = 'all';

    const firstTechnologies = [...new Set(projects.map(project => project.tags?.[0]).filter(Boolean))];
    firstTechnologies.forEach(technology => {
        const option = document.createElement('option');
        option.value = technology;
        option.textContent = technology;
        technologyFilter?.appendChild(option);
    });

    const perPage = () => window.innerWidth <= 600 ? 1 : window.innerWidth <= 1000 ? 2 : 4;
    const pages = () => Math.max(1, Math.ceil(cards.length / perPage()));

    function render() {
        const count = perPage();
        const total = pages();
        page = Math.min(page, total - 1);
        const width = grid.parentElement.clientWidth;
        const cardWidth = (width - 16 * (count - 1)) / count;
        grid.style.gridTemplateColumns = `repeat(${Math.max(cards.length, 1)}, ${cardWidth}px)`;
        grid.style.width = cards.length ? `${cards.length * cardWidth + 16 * (cards.length - 1)}px` : '0px';
        grid.style.transform = `translateX(-${page * width}px)`;
        pageLabel.textContent = cards.length ? `${page + 1} / ${total}` : '0 / 0';
        prev.disabled = cards.length === 0 || page === 0;
        next.disabled = cards.length === 0 || page >= total - 1;
    }

    function applyProjectFilters() {
        const selectedTechnology = technologyFilter?.value.trim().toLowerCase() || '';
        const searchText = technologySearch?.value.trim().toLowerCase() || '';

        cards = allCards.filter(card => {
            const status = (card.querySelector('.status')?.textContent || '').toLowerCase();
            const category = (card.querySelector('.project-top')?.textContent || '').toLowerCase();
            const technologies = [...card.querySelectorAll('.tag')].map(tag => tag.textContent.trim().toLowerCase());
            const statusMatches = activeStatus === 'all'
                || (activeStatus === 'completed' && status.includes('completed'))
                || (activeStatus === 'progress' && status.includes('progress'))
                || (activeStatus === 'industry' && (category.includes('industry') || category.includes('internship')));
            const technologyMatches = !selectedTechnology || technologies.includes(selectedTechnology);
            const searchMatches = !searchText || technologies.some(technology => technology.includes(searchText));
            return statusMatches && technologyMatches && searchMatches;
        });

        allCards.forEach(card => { card.style.display = cards.includes(card) ? 'flex' : 'none'; });
        if (emptyState) emptyState.hidden = cards.length > 0;
        page = 0;
        render();
    }

    statusFilters.forEach(button => button.addEventListener('click', () => {
        statusFilters.forEach(item => {
            const active = item === button;
            item.classList.toggle('active', active);
            item.setAttribute('aria-pressed', String(active));
        });
        activeStatus = button.dataset.filter;
        applyProjectFilters();
    }));
    technologyFilter?.addEventListener('change', applyProjectFilters);
    technologySearchButton?.addEventListener('click', applyProjectFilters);
    technologySearch?.addEventListener('keydown', event => {
        if (event.key === 'Enter') applyProjectFilters();
    });

    prev.addEventListener('click', () => { page = Math.max(0, page - 1); render(); });
    next.addEventListener('click', () => { page = Math.min(pages() - 1, page + 1); render(); });
    window.addEventListener('resize', render);
    render();
})();

// Progressive enhancement: responsive nav, filters, active section, and calm scroll reveals.
(() => {
    const toggle = document.querySelector('.nav-toggle'), nav = document.querySelector('.navlinks');
    if (toggle && nav) { toggle.addEventListener('click', () => { const open = nav.classList.toggle('open'); toggle.setAttribute('aria-expanded', String(open)); toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation'); toggle.textContent = open ? '×' : '☰'; }); nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); toggle.textContent = '☰'; })); }

    // Add profile URLs or contact details here; links render automatically when a field is filled.
    const contactDetails = {
        whatsapp: "0177458213",
        telegram: "0177458213",
        linkedin: "",
        indeed: "",
        jobstreet: "",
        email: "jayaselan0321@gmail.com",
        phone: "0177458213"
    };
    const contactMethods = document.getElementById('contactMethods');
    const webUrl = value => /^https?:\/\//i.test(value) ? value : `https://${value.replace(/^\/+/, '')}`;
    const malaysiaDigits = value => {
        const digits = value.replace(/\D/g, '');
        return digits.startsWith('0') ? `60${digits.slice(1)}` : digits;
    };
    const whatsappUrl = value => {
        if (/^https?:\/\//i.test(value)) return value;
        if (/^wa\.me\//i.test(value)) return `https://${value}`;
        return `https://wa.me/${malaysiaDigits(value)}`;
    };
    const telegramUrl = value => {
        if (/^https?:\/\//i.test(value)) return value;
        if (/^t\.me\//i.test(value)) return `https://${value}`;
        const handle = value.trim();
        if (/^\+?\d[\d\s()-]*$/.test(handle)) return `https://t.me/+${malaysiaDigits(handle)}`;
        return `https://t.me/${handle.replace(/^@/, '')}`;
    };
    const contactEntries = [
        {
            type: 'whatsapp', label: 'WhatsApp', value: contactDetails.whatsapp,
            href: whatsappUrl
        },
        {
            type: 'telegram', label: 'Telegram', value: contactDetails.telegram,
            href: telegramUrl
        },
        {
            type: 'linkedin', label: 'LinkedIn', value: contactDetails.linkedin, href: webUrl
        },
        {
            type: 'indeed', label: 'Indeed', value: contactDetails.indeed, href: webUrl
        },
        {
            type: 'jobstreet', label: 'JobStreet', value: contactDetails.jobstreet, href: webUrl
        },
        {
            type: 'email', label: 'Email me', value: contactDetails.email,
            href: value => `mailto:${value}`
        },
        {
            type: 'phone', label: value => `Phone · ${value}`, value: contactDetails.phone,
            href: value => `tel:${value.replace(/[^\d+]/g, '')}`
        }
    ];
    const createContactLink = (entry, quick = false) => {
        const value = entry.value.trim();
        if (!value) return null;
        const link = document.createElement('a');
        link.className = quick ? `contact-quick-link ${entry.type}` : `contact-method ${entry.type}`;
        link.href = entry.href(value);
        const label = typeof entry.label === 'function' ? entry.label(value) : entry.label;
        if (quick) {
            const icon = document.createElement('span');
            icon.className = 'contact-quick-icon';
            icon.textContent = entry.type === 'whatsapp' ? '◉' : '➤';
            link.append(icon, document.createTextNode(label));
        } else {
            const iconText = { email: '✉', linkedin: 'in', indeed: 'i', jobstreet: 'J', phone: '☎' }[entry.type];
            if (iconText) {
                const icon = document.createElement('span');
                icon.className = 'contact-icon';
                icon.textContent = iconText;
                link.appendChild(icon);
            }
            link.appendChild(document.createTextNode(label));
        }
        if (/^https?:/i.test(link.href)) {
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
        }
        return link;
    };

    if (contactMethods) {
        const primaryGroup = document.createElement('div');
        primaryGroup.className = 'contact-primary';
        const primaryOrder = ['email', 'linkedin', 'indeed', 'jobstreet', 'phone'];
        primaryOrder.map(type => contactEntries.find(entry => entry.type === type)).filter(Boolean).forEach(entry => {
            const link = createContactLink(entry);
            if (link) primaryGroup.appendChild(link);
        });
        if (primaryGroup.childElementCount) contactMethods.appendChild(primaryGroup);

        const quickEntries = contactEntries.filter(entry => ['whatsapp', 'telegram'].includes(entry.type));
        const availableQuickEntries = quickEntries.filter(entry => entry.value.trim());
        if (availableQuickEntries.length) {
            const quickGroup = document.createElement('div');
            quickGroup.className = 'contact-quick';
            const quickLabel = document.createElement('span');
            quickLabel.className = 'contact-quick-label';
            quickLabel.textContent = 'Quick contact:';
            quickGroup.appendChild(quickLabel);
            availableQuickEntries.forEach(entry => quickGroup.appendChild(createContactLink(entry, true)));
            contactMethods.appendChild(quickGroup);
        }
    }

    const revealTargets = document.querySelectorAll('.hero>div:first-child,.hero-aside,.section-head,.about-intro,.about-copy,.experience-entry,.project,.skill-group,.contact-band');
    revealTargets.forEach(el => el.classList.add('reveal'));
    if ('IntersectionObserver' in window) { const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); } }), { threshold: .12 }); revealTargets.forEach(el => observer.observe(el)); } else revealTargets.forEach(el => el.classList.add('is-visible'));
    const navLinks = [...document.querySelectorAll('.navlinks a[href^="#"]')];
    const sections = navLinks.map(link => document.getElementById(link.hash.slice(1))).filter(Boolean);
    const navIndicator = document.querySelector('.nav-indicator');
    let activeNavLink = null;
    let pinnedNavLink = null;
    let activeClickTimer = null;
    const moveNavIndicator = link => {
        if (!link || !navIndicator) return;
        activeNavLink = link;
        navIndicator.style.width = `${link.offsetWidth}px`;
        navIndicator.style.transform = `translate(${link.offsetLeft}px, -50%)`;
        navIndicator.classList.add('visible');
    };
    navLinks.forEach(link => link.addEventListener('click', () => {
        navLinks.forEach(item => item.classList.toggle('active', item === link));
        moveNavIndicator(link);
        pinnedNavLink = link;
        window.clearTimeout(activeClickTimer);
        activeClickTimer = window.setTimeout(() => { pinnedNavLink = null; }, 1800);
    }));
    window.addEventListener('resize', () => moveNavIndicator(activeNavLink));
    if ('IntersectionObserver' in window) {
        const activeObserver = new IntersectionObserver(entries => entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            if (pinnedNavLink && pinnedNavLink.hash !== '#' + entry.target.id) return;
            const currentLink = navLinks.find(link => link.hash === '#' + entry.target.id);
            navLinks.forEach(link => link.classList.toggle('active', link === currentLink));
            moveNavIndicator(currentLink);
            if (pinnedNavLink === currentLink) {
                pinnedNavLink = null;
                window.clearTimeout(activeClickTimer);
            }
        }), { rootMargin: '-35% 0px -55% 0px' });
        sections.forEach(section => activeObserver.observe(section));
    }
})();
