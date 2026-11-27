// About, Services, Projects, Products, Technologies, Industries, Why, Roadmap.
import { site } from '../config.js';
import {
  services, products, techCategories, techMarquee, industries, why, roadmap, projects, ieeeCatalogue,
} from '../data/content.js';
import {
  join, esc, lines, eyebrow, arrow, button, textLink, marquee, ctaBlock, sectionHead, pageHero, industryIcon, logo, countWord,
} from '../components/ui.js';
import { processMarquee } from './home.js';

const wa = `https://wa.me/${site.whatsapp.number}`;

// ── About ────────────────────────────────────────────────────
export const about = {
  slug: 'about',
  file: 'about.html',
  title: 'About Us',
  description:
    'Who Quantum Sitex is: a hybrid technology company that builds software for clients worldwide and develops its own software products.',
  body: () => `
${pageHero({
  eyebrowText: 'About us',
  heading: ['A technology company', 'built on <em>ideas</em>'],
  intro: 'Quantum Sitex builds software for clients and develops software products of its own — two tracks driven by the same goal: turning ideas into impact.',
})}

<section class="section" aria-labelledby="who-title">
  <div class="wrap split">
    <div class="split__label">${eyebrow('Who we are')}</div>
    <div class="split__body">
      <h2 class="display h-md" id="who-title" data-split="lines">${lines(['Who <em>we</em> are'])}</h2>
      <p class="lead" data-reveal>Quantum Sitex is a hybrid technology company. We design and develop websites, web applications, AI integrations and automation for clients — and we’re building our own commercial software products alongside that work.</p>
      <p data-reveal>We work with startups, small businesses, SMEs, large enterprises and individuals. We’re global from day one: if you can reach us by email or WhatsApp, we can work together.</p>
    </div>
  </div>
</section>

<section class="section section--light" aria-labelledby="vision-title">
  <div class="wrap split">
    <div class="split__label">${eyebrow('Our vision')}</div>
    <div class="split__body">
      <h2 class="sr-only" id="vision-title">Our vision</h2>
      <p class="statement" data-split="words">A world where any organization or individual, at any size, can turn a good idea into <em>software that makes a real difference.</em></p>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="mission-title">
  <div class="wrap split">
    <div class="split__label">${eyebrow('Our mission')}</div>
    <div class="split__body">
      <h2 class="sr-only" id="mission-title">Our mission</h2>
      <p class="statement" data-split="words">To turn ideas into dependable, well-designed software — by listening closely, choosing the right technology for each problem and <em>putting AI to work where it genuinely helps.</em></p>
    </div>
  </div>
</section>

<section class="section section--line" aria-labelledby="do-title">
  <div class="wrap split">
    <div class="split__label">${eyebrow('What we do')}</div>
    <div class="split__body">
      <h2 class="display h-md" id="do-title" data-split="lines">${lines(['Two tracks.', 'One <em>direction.</em>'])}</h2>
      <div class="tracks" data-stagger>
        <div class="tracks__item" data-reveal>
          <span class="tag">Available now</span>
          <h3>Services for clients</h3>
          <p>Website and web application development, AI integration, UI/UX design, automation, cloud, APIs, e-commerce, data and ongoing support.</p>
          ${textLink('View services', 'services.html')}
        </div>
        <div class="tracks__item" data-reveal>
          <span class="tag tag--outline">Planned</span>
          <h3>Products of our own</h3>
          <p>AI-integrated web applications, SaaS products, business management software and industry-specific software, starting with education.</p>
          ${textLink('View product plans', 'products.html')}
        </div>
      </div>
    </div>
  </div>
</section>

${ctaBlock({
  heading: ['Every great project', 'starts with a <em>conversation.</em>'],
  text: 'Tell us about your idea, however early it is.',
  primary: ['Get in touch', 'contact.html'],
})}
`,
};

// ── IEEE Projects catalogue (lives inside the Services page) ─
const ieeeCount = ieeeCatalogue.reduce((n, c) => n + c.projects.length, 0);
const pad = (n) => String(n).padStart(2, '0');
const ieeeEnquiry = (p) => `contact.html?service=ieee-projects&project=${encodeURIComponent(p.title)}#enquiry`;

const ieeeCard = (cat, p) => `
<article class="ieee-card" data-reveal>
  <p class="ieee-card__top"><span class="ieee-card__n">P${pad(p.n)}</span><span class="ieee-card__cat">${cat.name}</span></p>
  <h4 class="ieee-card__title">${p.title}</h4>
  <p class="ieee-card__overview">${p.overview}</p>
  <ul class="chips" aria-label="Main technologies">${join(p.tech, (t) => `<li>${t}</li>`)}</ul>
  <div class="ieee-card__actions">
    <button class="tlink" type="button" data-dialog-open="dlg-ieee-${p.n}" aria-haspopup="dialog"><span>View details<span class="sr-only">: project ${p.n}</span></span>${arrow()}</button>
    <a class="btn btn--ghost btn--sm" href="${ieeeEnquiry(p)}"><span class="btn__label" data-label="Enquire about this project"><span>Enquire about this project</span></span>${arrow()}<span class="sr-only">: ${esc(p.title)}</span></a>
  </div>
</article>`;

const ieeeDialog = (cat, p) => `
<dialog class="pdlg" id="dlg-ieee-${p.n}" aria-labelledby="dlg-ieee-${p.n}-title">
  <div class="pdlg__inner">
    <div class="pdlg__head">
      <p class="proj__meta"><span class="tag tag--outline">P${pad(p.n)} · ${cat.name}</span><span class="tag">Project idea</span></p>
      <button class="pdlg__close" type="button" data-dialog-close aria-label="Close details">
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18"/></svg>
      </button>
    </div>
    <h2 class="pdlg__title ieee-dlg__title" id="dlg-ieee-${p.n}-title">${p.title}</h2>
    <div class="pdlg__grid">
      <div class="pdlg__about">
        <h3 class="pdlg__h">Project overview</h3>
        <p>${p.overview}</p>
        <h3 class="pdlg__h">Project objective</h3>
        <p>${p.objective}</p>
        <h3 class="pdlg__h">Core architecture</h3>
        <p class="ieee-dlg__arch">${p.architecture}</p>
      </div>
      <div class="pdlg__lists">
        <h3 class="pdlg__h">Technologies involved</h3>
        <ul class="chips">${join(p.tech, (t) => `<li>${t}</li>`)}</ul>
        <p class="ieee-dlg__note">This is a project idea, not a completed project. We develop it with you, tailored to your requirements.</p>
        <a class="btn btn--solid" href="${ieeeEnquiry(p)}"><span class="btn__label" data-label="Enquire about this project"><span>Enquire about this project</span></span>${arrow()}</a>
      </div>
    </div>
  </div>
</dialog>`;

const ieeeSection = () => `
<section class="section ieee" id="ieee-projects-catalogue" aria-labelledby="ieee-title">
  <div class="wrap">
    ${sectionHead({
      eyebrowText: 'IEEE Projects catalogue',
      heading: [`${countWord(ieeeCount)} project ideas.`, 'Built <em>with you.</em>'],
      id: 'ieee-title',
      aside: `<p>Advanced project ideas we can develop with college students, across three areas. Pick one as a starting point, or tell us your own requirements.</p>`,
    })}
    <div class="ieee-notice" data-reveal>
      <span class="tag tag--outline">Project ideas</span>
      <p>These are proposed projects we can build with you. They are not completed or previously delivered projects, and Quantum Sitex is not affiliated with, approved or endorsed by IEEE.</p>
    </div>
    <nav class="ieee-index" aria-label="IEEE project categories" data-reveal>
      ${join(ieeeCatalogue, (c) => `<a href="#ieee-${c.id}"><span>${c.number}</span>${c.name}<em>${c.projects.length}</em></a>`)}
    </nav>
    ${join(ieeeCatalogue, (c) => `
    <div class="ieee-cat" id="ieee-${c.id}">
      <div class="ieee-cat__head" data-reveal>
        <span class="ieee-cat__num" aria-hidden="true">${c.number}</span>
        <h3 class="display ieee-cat__name"><span class="sr-only">Category ${c.number}: </span>${c.name}</h3>
        <p class="ieee-cat__count">${c.projects.length} project ideas</p>
      </div>
      <div class="ieee-grid" data-stagger>${join(c.projects, (p) => ieeeCard(c, p))}</div>
    </div>`)}
  </div>
  ${join(ieeeCatalogue, (c) => join(c.projects, (p) => ieeeDialog(c, p)))}
</section>`;

// ── Services ─────────────────────────────────────────────────
export const servicesPage = {
  slug: 'services',
  file: 'services.html',
  title: 'Services',
  description:
    'Website and web application development, AI development and integration, UI/UX design, automation, cloud & DevOps, APIs, e-commerce, maintenance, data-driven solutions and IEEE Projects for college students.',
  body: () => `
${pageHero({
  eyebrowText: 'Services',
  heading: ['We don’t just', 'build software.', 'We build <em>possibilities.</em>'],
  intro: `${countWord(services.length)} services, one approach: understand the problem first, then build what solves it. Every engagement can be shaped around your own requirements.`,
})}

<section class="section section--tight" aria-label="All services">
  <div class="wrap">
    <p class="legend" data-reveal>
      <span><b>Build</b> — products people use</span>
      <span><b>Intelligence</b> — AI, automation & data</span>
      <span><b>Design</b> — how it looks and works</span>
      <span><b>Operate</b> — keeping it running</span>
      <span><b>Academic</b> — projects for college students</span>
    </p>
    <div class="svc-list">
      ${join(services, (s) => `
      <article class="svc" id="${s.slug}" data-reveal>
        <p class="svc__group">${s.group}</p>
        <h2 class="svc__name">${s.name}</h2>
        <div class="svc__body">
          <p>${s.summary}</p>
          ${s.more ? `<p>${s.more}</p>` : ''}
          <ul class="chips" aria-label="Can include">${join(s.includes, (i) => `<li>${i}</li>`)}</ul>
          ${s.cta ? `<div class="btn-row">${button(s.cta.label, s.cta.href)}${textLink(`Enquire about ${s.name}`, `contact.html?service=${s.slug}#enquiry`)}</div>`
            : textLink(`Enquire about ${s.name}`, `contact.html?service=${s.slug}#enquiry`)}
        </div>
      </article>`)}
    </div>
  </div>
</section>

${ieeeSection()}

${processMarquee('Our process, from idea to growth')}

${ctaBlock({
  heading: ['Need something', 'not on this <em>list?</em>'],
  text: 'Most projects mix several of these. Describe what you need and we’ll suggest the right combination.',
  primary: ['Describe your requirements', 'contact.html#enquiry'],
})}
`,
};

// ── Projects ─────────────────────────────────────────────────
const projImg = (p, eager = false) => p.image
  ? `<img src="${p.image}" alt="${esc(p.imageAlt || '')}" width="${p.width || ''}" height="${p.height || ''}" ${eager ? '' : 'loading="lazy"'} decoding="async" data-img>`
  : '';

const newTab = '<span class="sr-only"> (opens in a new tab)</span>';
const projectLinks = (p) => `
  ${p.demoUrl ? textLink(`${p.demoLabel || 'Live demo'}${newTab}`, p.demoUrl, 'target="_blank" rel="noopener noreferrer"') : ''}
  ${p.codeUrl ? textLink(`Source code${newTab}`, p.codeUrl, 'target="_blank" rel="noopener noreferrer"') : ''}`;
const hasTech = (p) => Boolean(p.tech && p.tech.length);

const projectCard = (p) => `
<article class="proj" data-reveal>
  <div class="proj__media" data-dialog-open="dlg-${p.slug}">${projImg(p)}</div>
  <p class="proj__meta"><span class="tag tag--outline">${p.category}</span>${hasTech(p) ? `<span>${p.tech.join(' · ')}</span>` : ''}</p>
  <h3 class="proj__title">${p.title}</h3>
  <p>${p.summary}</p>
  <div class="btn-row">
    <button class="tlink" type="button" data-dialog-open="dlg-${p.slug}" aria-haspopup="dialog"><span>View details</span>${arrow()}</button>
    ${projectLinks(p)}
  </div>
</article>`;

// Detail view: native <dialog>, opened by main.js. Keyboard: Esc closes.
const projectDialog = (p) => `
<dialog class="pdlg" id="dlg-${p.slug}" aria-labelledby="dlg-${p.slug}-title">
  <div class="pdlg__inner">
    <div class="pdlg__head">
      <p class="proj__meta"><span class="tag tag--outline">${p.category}</span><span class="tag">${p.status}</span></p>
      <button class="pdlg__close" type="button" data-dialog-close aria-label="Close details">
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18"/></svg>
      </button>
    </div>
    <h2 class="display pdlg__title" id="dlg-${p.slug}-title">${p.title}</h2>
    ${p.image ? `<figure class="pdlg__media">
      <a href="${p.image}" target="_blank" rel="noopener" aria-label="Open full-size screenshot of ${esc(p.title)} in a new tab">${projImg(p)}</a>
      <figcaption>${p.imageCaption || 'Original dashboard screenshot.'} <a href="${p.image}" target="_blank" rel="noopener">Open full size</a></figcaption>
    </figure>` : ''}
    <div class="pdlg__grid${p.features || p.skills ? '' : ' pdlg__grid--single'}">
      <div class="pdlg__about">
        <h3 class="pdlg__h">About the project</h3>
        ${join(p.description || [p.summary], (para) => `<p>${para}</p>`)}
        ${hasTech(p) ? `<h3 class="pdlg__h">Technology</h3>
        <ul class="chips">${join(p.tech, (t) => `<li>${t}</li>`)}</ul>` : ''}
        ${p.demoUrl || p.codeUrl ? `<div class="btn-row">${projectLinks(p)}</div>` : ''}
      </div>
      ${p.features || p.skills ? `<div class="pdlg__lists">
        ${p.features ? `<h3 class="pdlg__h">Dashboard features</h3><ul class="pdlg__features">${join(p.features, (f) => `<li>${f}</li>`)}</ul>` : ''}
        ${p.skills ? `<h3 class="pdlg__h">Skills demonstrated</h3><ul class="chips">${join(p.skills, (s) => `<li>${s}</li>`)}</ul>` : ''}
      </div>` : ''}
    </div>
  </div>
</dialog>`;

const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Group projects by category, keeping first-seen order.
const projectGroups = () => {
  const groups = new Map();
  projects.forEach((p) => {
    if (!groups.has(p.category)) groups.set(p.category, []);
    groups.get(p.category).push(p);
  });
  return [...groups];
};

export const projectsPage = {
  slug: 'projects',
  file: 'projects.html',
  title: 'Projects',
  description: 'Completed projects by Quantum Sitex, including Power BI data analytics dashboards, with original screenshots, features and technologies used.',
  body: () => `
${pageHero({
  eyebrowText: 'Projects',
  heading: ['Our', '<em>work</em>'],
  intro: 'Real, completed projects only. Each one is shown with its original screenshots, what it does and the technologies used.',
})}

<section class="section section--tight" aria-label="Projects by category">
  <div class="wrap">
    ${projects.length ? join(projectGroups(), ([cat, list]) => `
    <div class="proj-cat" id="${slugify(cat)}">
      <div class="proj-cat__head" data-reveal>
        <h2 class="display h-md">${cat}</h2>
        <p class="proj-cat__count">${list.length} ${list.length === 1 ? 'project' : 'projects'}</p>
      </div>
      <div class="proj-grid" data-stagger>${join(list, projectCard)}</div>
    </div>`) + join(projects, projectDialog) : `
    <div class="empty" data-reveal>
      <div class="empty__frame" aria-hidden="true"><span></span><span></span><span></span></div>
      <div class="empty__body">
        <p class="eyebrow">Status</p>
        <p class="display h-md">No projects published yet</p>
        <p>We’re building our first demo projects now. Rather than fill this page with placeholders, we’ll add each one as it’s finished.</p>
        <p class="empty__spec-h">Each project entry will include</p>
        <ul class="empty__spec">
          <li>Screenshots</li><li>What it does</li><li>Technologies used</li><li>Live demo link</li>
        </ul>
      </div>
    </div>`}
  </div>
</section>

${ctaBlock({
  heading: ['Have something', 'you want <em>built?</em>'],
  text: 'You don’t need to wait for the portfolio to fill up. Tell us your idea and we’ll talk through how we’d approach it.',
  primary: ['Start a conversation', 'contact.html'],
  secondary: ['View services', 'services.html'],
})}
`,
};

// ── Products ─────────────────────────────────────────────────
export const productsPage = {
  slug: 'products',
  file: 'products.html',
  title: 'Products',
  description:
    'Planned Quantum Sitex products: AI-integrated web applications, SaaS products, business management software and industry-specific software.',
  body: () => `
${pageHero({
  eyebrowText: 'Products',
  heading: ['Software', 'we’re <em>building</em>'],
  intro: 'Beyond client work, we’re developing products of our own. These are the four categories we’re planning.',
  aside: `<div class="notice"><span class="tag tag--outline">Planned</span><p>None of these products are commercially available yet. We’ll update this page as each one launches.</p></div>`,
})}

<section class="section section--tight" aria-label="Product categories">
  <div class="wrap prod-list">
    ${join(products, (p, i) => `
    <article class="prod" id="${p.slug}" data-reveal>
      <div class="prod__head">
        <span class="tag tag--outline">Planned</span>
        <h2 class="display prod__name">${p.name}</h2>
      </div>
      <div class="prod__body">
        <p class="lead">${p.summary}</p>
        <p class="prod__areas-h">${i === 1 ? 'Direction' : 'Possible areas'}</p>
        <ul class="prod__areas">${join(p.areas, (a) => `<li>${a}</li>`)}</ul>
      </div>
    </article>`)}
  </div>
</section>

${ctaBlock({
  heading: ['Need one of these', '<em>today?</em>'],
  text: 'While our products are in development, we can build a custom solution in any of these areas as a service.',
  primary: ['Discuss a custom build', 'contact.html#enquiry'],
})}
`,
};

// ── Technologies ─────────────────────────────────────────────
const techItem = ([label, slug]) => `<span class="tech">${logo(slug) || `<span class="tech__mono" aria-hidden="true">${label[0]}</span>`}<span>${label}</span></span>`;

export const technologiesPage = {
  slug: 'technologies',
  file: 'technologies.html',
  title: 'Technologies',
  description:
    'The technology ecosystem Quantum Sitex draws from: frontend, backend, mobile, AI and machine learning, AI platforms, databases, cloud & DevOps, APIs and tools.',
  body: () => `
${pageHero({
  eyebrowText: 'Technologies',
  heading: ['The stack behind', 'the <em>build</em>'],
  intro: 'Languages, frameworks, AI platforms and cloud tools. We choose what fits each project, rather than forcing one stack onto every problem.',
})}

<section class="tech-band" aria-label="Technology ecosystem">
  ${marquee({ label: 'Languages and frameworks', direction: 'left', speed: 55, cls: 'marquee--tech', items: techMarquee.left.map(techItem) })}
  ${marquee({ label: 'AI platforms, data and cloud', direction: 'right', speed: 60, cls: 'marquee--tech', items: techMarquee.right.map(techItem) })}
</section>

<section class="section" aria-labelledby="eco-title">
  <div class="wrap">
    ${sectionHead({ eyebrowText: 'Ecosystem', heading: ['Nine areas.', 'One <em>toolkit.</em>'], id: 'eco-title' })}
    <dl class="eco">
      ${join(techCategories, (c) => `
      <div class="eco__row" data-reveal>
        <dt>${c.name}</dt>
        <dd><ul>${join(c.items, (t) => `<li>${t}</li>`)}</ul></dd>
      </div>`)}
    </dl>
    <p class="fine" data-reveal>Technologies listed here are part of the toolkit we choose from. They don’t indicate certifications or official partnerships. Product names and logos belong to their respective owners.</p>
  </div>
</section>

${ctaBlock({
  heading: ['Not sure which', 'stack you <em>need?</em>'],
  text: 'Tell us what you want to build. We’ll recommend technologies based on your goals, budget and timeline.',
  primary: ['Ask us', 'contact.html#enquiry'],
})}
`,
};

// ── Industries ───────────────────────────────────────────────
export const industriesPage = {
  slug: 'industries',
  file: 'industries.html',
  title: 'Industries',
  description:
    'Industries Quantum Sitex aims to serve: education, healthcare, real estate, retail & e-commerce, finance & fintech, hospitality, logistics, manufacturing, professional services and media.',
  body: () => `
${pageHero({
  eyebrowText: 'Industries',
  heading: ['Every industry', 'has its own <em>problems</em>'],
  intro: 'Software needs change from sector to sector. These are the ten industries we aim to serve, and the kinds of solutions we can build for each.',
})}

<section class="section section--tight" aria-label="Industries">
  <div class="wrap">
    <ul class="ind-list">
      ${join(industries, (ind) => `
      <li class="ind" id="${ind.slug}" data-reveal>
        <span class="ind__icon">${industryIcon(ind.slug)}</span>
        <h2 class="ind__name">${ind.name}</h2>
        <p class="ind__line">${ind.line}</p>
        <a class="ind__link" href="contact.html#enquiry" aria-label="Discuss a ${ind.name} project">Discuss a project${arrow()}</a>
      </li>`)}
    </ul>
  </div>
</section>

${ctaBlock({
  heading: ['Your industry', 'isn’t <em>listed?</em>'],
  text: 'These are where we’re focusing first, not a limit. If you have a problem software can solve, we want to hear it.',
  primary: ['Tell us about it', 'contact.html#enquiry'],
})}
`,
};

// ── Why Quantum Sitex ────────────────────────────────────────
export const whyPage = {
  slug: 'why',
  file: 'why.html',
  title: 'Why Quantum Sitex',
  description:
    'How Quantum Sitex works: client-focused, modern technology, AI-driven innovation, custom solutions, scalable development and continuous support.',
  body: () => `
${pageHero({
  eyebrowText: 'Why Quantum Sitex',
  heading: ['More than technology.', 'A better way <em>forward.</em>'],
  intro: 'Six principles that shape how we approach every project, whatever its size.',
})}

<section class="section section--tight" aria-label="Our principles">
  <div class="wrap">
    <ol class="why-list">
      ${join(why.slice(0, 3), (w) => `<li class="why" data-reveal><h2 class="why__name">${w.name}</h2><p>${w.text}</p></li>`)}
    </ol>
  </div>
</section>

<section class="section section--light interlude" aria-label="Statement">
  <div class="wrap">
    <p class="display interlude__text" data-split="lines">${lines(['Your challenges.', 'Our creative <em>thinking.</em>'])}</p>
  </div>
</section>

<section class="section section--tight" aria-label="Our principles, continued">
  <div class="wrap">
    <ol class="why-list" start="4">
      ${join(why.slice(3), (w) => `<li class="why" data-reveal><h2 class="why__name">${w.name}</h2><p>${w.text}</p></li>`)}
    </ol>
  </div>
</section>

${ctaBlock({
  heading: ['Built around', 'your <em>vision.</em>'],
  text: 'Tell us where you want to go. We’ll help you work out how to get there.',
  primary: ['Start a conversation', 'contact.html'],
})}
`,
};

// ── Future Roadmap ───────────────────────────────────────────
export const roadmapPage = {
  slug: 'roadmap',
  file: 'roadmap.html',
  title: 'Future Roadmap',
  description:
    'Where Quantum Sitex is heading: building the foundation, expanding into digital products and growing a global software ecosystem.',
  body: () => `
${pageHero({
  eyebrowText: 'Future roadmap',
  heading: ['Today we imagine.', 'Tomorrow we <em>innovate.</em>'],
  intro: 'Our direction in three stages. These are ambitions, not fixed dates — we’ll update this page as we make progress.',
})}

<section class="section section--tight" aria-label="Roadmap stages">
  <div class="wrap">
    <ol class="road" data-road>
      <span class="road__track" aria-hidden="true"><span class="road__fill" data-road-fill></span></span>
      ${join(roadmap, (r, i) => `
      <li class="road__stage${i === 0 ? ' is-current' : ''}" data-reveal>
        <span class="road__node" aria-hidden="true"></span>
        <p class="road__meta"><span>${r.stage}</span><span class="tag ${i === 0 ? '' : 'tag--outline'}">${r.status}</span></p>
        <h2 class="display road__name">${r.name}</h2>
        <p class="road__text">${r.text}</p>
      </li>`)}
    </ol>
  </div>
</section>

${ctaBlock({
  heading: ['Want to build', 'the future <em>with us?</em>'],
  text: 'Whether you have a project now or an idea for later, we’d like to hear from you.',
  primary: ['Get in touch', 'contact.html'],
  secondary: ['Message on WhatsApp', wa, 'target="_blank" rel="noopener"'],
})}
`,
};
