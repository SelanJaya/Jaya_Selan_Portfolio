import { projects } from './projects-data.js';

const detailNav = document.querySelector('.detail-toc');
const navIndicator = detailNav?.querySelector('.nav-indicator');
const navLinks = [...(detailNav?.querySelectorAll('a[href^="#"]') || [])];
let activeNavLink = null;

const moveNavIndicator = link => {
    if (!link || !navIndicator || !detailNav) return;
    activeNavLink = link;
    const navRect = detailNav.getBoundingClientRect();
    const linkRect = link.getBoundingClientRect();
    navIndicator.style.width = `${link.offsetWidth}px`;
    navIndicator.style.left = `${linkRect.left - navRect.left + detailNav.scrollLeft}px`;
    navIndicator.style.transform = 'translateY(-50%)';
    navIndicator.classList.add('visible');
};

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.forEach(item => item.classList.toggle('active', item === link));
        moveNavIndicator(link);
    });
});

if (navLinks.length) {
    navLinks[0].classList.add('active');
    moveNavIndicator(navLinks[0]);
}

if ('IntersectionObserver' in window) {
    const sections = navLinks
        .map(link => document.getElementById(link.hash.slice(1)))
        .filter(Boolean);
    const sectionObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const currentLink = navLinks.find(link => link.hash === `#${entry.target.id}`);
            navLinks.forEach(link => link.classList.toggle('active', link === currentLink));
            moveNavIndicator(currentLink);
        });
    }, { rootMargin: '-35% 0px -55% 0px' });

    sections.forEach(section => sectionObserver.observe(section));
}

detailNav?.addEventListener('scroll', () => moveNavIndicator(activeNavLink));
window.addEventListener('resize', () => moveNavIndicator(activeNavLink));

const params = new URLSearchParams(window.location.search);
const requestedProject = params.get('project');
const project = projects.find(item => item.id === requestedProject) || projects[0];
const detail = project.details;
const setText = (selector, value) => {
    const element = document.querySelector(selector);
    if (element && value) element.textContent = value;
};
const escapeHtml = value => String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[character]));

document.title = `${project.name} — Project Case Study | Jaya Selan Balan`;
setText('.detail-overline', project.category.toUpperCase());
document.querySelector('#project-title').childNodes[0].textContent = project.name;
setText('.detail-lead', project.description);
document.querySelector('.detail-tags').innerHTML = project.tags.map(tag => `<span>${escapeHtml(tag)}</span>`).join('');
setText('.visual-live-dot', project.status.toUpperCase());
document.querySelector('.visual-project-name').innerHTML = escapeHtml(project.name).replace(/\s+/g, '<br>');
document.querySelectorAll('.detail-meta strong').forEach((element, index) => {
    element.textContent = [detail.type, detail.duration, project.status, detail.role][index];
});

setText('#overview .detail-copy', detail.overview);
document.querySelectorAll('#overview .detail-facts strong').forEach((element, index) => {
    element.textContent = [project.name, detail.type, detail.duration, project.status][index];
});

setText('#problem .detail-copy', detail.problem);
document.querySelectorAll('#problem .detail-points p').forEach((element, index) => {
    element.textContent = [detail.problem, detail.objective, detail.users][index];
});

setText('#role .detail-copy', project.contribution);
document.querySelector('#role .detail-points').innerHTML = detail.responsibilities.map((item, index) => `
    <article><span>${['RESPONSIBILITIES', 'FEATURES DEVELOPED', 'IMPLEMENTATION', 'INTEGRATIONS'][index] || 'CONTRIBUTION'}</span><p>${escapeHtml(item)}</p></article>
`).join('');

const stackRows = document.querySelectorAll('#stack .stack-list p');
Object.values(detail.stack).forEach((value, index) => { if (stackRows[index]) stackRows[index].textContent = value; });
setText('#features .detail-copy', `Key capabilities of ${project.name}, designed around the needs of ${detail.users.toLowerCase()}`);
document.querySelector('#features .feature-list').innerHTML = detail.featureDetails.map((feature, index) => `
    <article><span>${String(index + 1).padStart(2, '0')}</span><div><h3>${escapeHtml(feature.name)}</h3><p>${escapeHtml(feature.description)}</p></div></article>
`).join('');
const screenshotGrid = document.querySelector('.screenshot-grid');
if (screenshotGrid && detail.screenshotImages?.length) {
    screenshotGrid.hidden = false;
    screenshotGrid.replaceChildren();
    detail.screenshotImages.forEach((imagePath, index) => {
        const captionText = detail.screenshots[index] || `${project.name} screenshot ${index + 1}`;
        const figure = document.createElement('figure');
        const image = document.createElement('img');
        image.className = 'project-screenshot';
        image.src = imagePath;
        image.alt = captionText;
        image.tabIndex = 0;
        image.setAttribute('role', 'button');
        image.setAttribute('aria-label', `Open larger image: ${captionText}`);
        image.loading = 'lazy';
        image.decoding = 'async';

        const caption = document.createElement('figcaption');
        caption.textContent = captionText;
        image.addEventListener('error', () => {
            figure.remove();
            if (!screenshotGrid.querySelector('figure')) screenshotGrid.hidden = true;
        });
        figure.append(image, caption);
        screenshotGrid.appendChild(figure);
    });
} else {
    if (screenshotGrid) screenshotGrid.hidden = true;
}

setText('#architecture .detail-copy', detail.architecture.description);
setText('#architecture .detail-section-heading h2', detail.architecture.sectionTitle || 'System architecture');
document.querySelectorAll('.architecture-node').forEach((node, index) => {
    node.querySelector('strong').textContent = ['Frontend', 'Backend', 'Data & APIs'][index];
    node.querySelector('small').textContent = [detail.frontend, detail.backend, detail.integrations][index];
});
document.querySelectorAll('.architecture-notes p').forEach((element, index) => {
    const labels = ['Frontend', 'Backend', 'Database & API'];
    element.innerHTML = `<strong>${labels[index]}</strong> ${escapeHtml([detail.frontend, detail.backend, detail.integrations][index])}`;
});
const architectureFigure = document.querySelector('.architecture-figure');
if (detail.architecture.diagrams?.length && architectureFigure) {
    const diagramGallery = document.createElement('div');
    diagramGallery.className = 'architecture-diagrams';
    diagramGallery.setAttribute('aria-label', `${project.name} diagrams`);

    detail.architecture.diagrams.forEach(diagram => {
        const figure = document.createElement('figure');
        figure.className = 'architecture-diagram-card';

        const image = document.createElement('img');
        image.className = 'project-screenshot architecture-screenshot';
        image.src = diagram.image;
        image.alt = `${diagram.type}: ${diagram.caption}`;
        image.tabIndex = 0;
        image.setAttribute('role', 'button');
        image.setAttribute('aria-label', `Open larger image: ${image.alt}`);
        image.loading = 'lazy';
        image.decoding = 'async';

        const caption = document.createElement('figcaption');
        caption.textContent = diagram.caption;
        image.addEventListener('error', () => {
            figure.remove();
            if (!diagramGallery.querySelector('figure')) diagramGallery.hidden = true;
        });
        figure.append(image, caption);
        diagramGallery.appendChild(figure);
    });

    architectureFigure.replaceWith(diagramGallery);
} else {
    const architecturePlaceholder = document.querySelector('.diagram-placeholder');
    const architectureCaption = document.querySelector('.architecture-figure figcaption');
    if (architectureCaption && detail.architecture.diagramCaption) {
        architectureCaption.textContent = detail.architecture.diagramCaption;
    }
    if (architecturePlaceholder) {
        const diagramLabel = architecturePlaceholder.querySelector('span');
        if (diagramLabel) diagramLabel.textContent = (detail.architecture.diagramType || 'Architecture diagram').toUpperCase();

        if (detail.architecture.diagramImage) {
            const image = document.createElement('img');
            image.className = 'project-screenshot architecture-screenshot';
            image.src = detail.architecture.diagramImage;
            image.alt = detail.architecture.diagramCaption || detail.architecture.diagramType || 'Project diagram';
            image.tabIndex = 0;
            image.setAttribute('role', 'button');
            image.setAttribute('aria-label', `Open larger image: ${image.alt}`);
            image.loading = 'lazy';
            image.decoding = 'async';
            image.addEventListener('error', () => architectureFigure?.remove());
            architecturePlaceholder.replaceWith(image);
        } else {
            architectureFigure?.setAttribute('hidden', '');
        }
    }
}

const imagePreview = document.querySelector('#imagePreview');
const previewImage = imagePreview?.querySelector('img');
const openImagePreview = image => {
    if (!imagePreview || !previewImage) return;
    previewImage.src = image.currentSrc || image.src;
    previewImage.alt = image.alt;
    imagePreview.showModal();
};

document.addEventListener('click', event => {
    const image = event.target.closest('.project-screenshot');
    if (image) openImagePreview(image);
});

document.addEventListener('keydown', event => {
    if ((event.key === 'Enter' || event.key === ' ') && event.target.matches('.project-screenshot')) {
        event.preventDefault();
        openImagePreview(event.target);
    }
});

imagePreview?.querySelector('.image-lightbox-close')?.addEventListener('click', () => imagePreview.close());
imagePreview?.addEventListener('click', event => {
    if (event.target === imagePreview) imagePreview.close();
});

document.querySelectorAll('#challenges .challenge-card p').forEach((element, index) => {
    element.textContent = [detail.challenge, detail.approach, detail.solution, detail.learned][index];
});
setText('.result-callout p', detail.outcome);
document.querySelectorAll('#results .detail-points p').forEach((element, index) => {
    element.textContent = [detail.outcome, detail.skills, detail.next][index];
});

// Keep the project's id available in the URL so each card opens its own case study.
if (requestedProject !== project.id) history.replaceState(null, '', `?project=${encodeURIComponent(project.id)}`);
