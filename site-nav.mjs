// The one top bar for the whole site: homepage, content pages, and the RFP Grader.
// Behaviour lives in marketing/nav.js and styling in marketing/nav.css.
// List only pages and sections that exist; scripts/verify-site.mjs fails the build on a dead link.
import { customerStoryPath } from './buyer-proof.mjs';

export const topbarPlaceholder = '<!-- site-topbar -->';

const DEMO = '/30min-meeting';
const LOGIN = 'https://app.propagent.ai/';

// Each menu closes with one picture, like a poster: the product, or the measured customer result.
const demoFeature = { image: '/hero-demo/menu.jpg', heading: 'See it on your own RFP', href: DEMO };
const storyFeature = { result: ['5 days', '30 min'], heading: 'From first draft to the shortlist', href: customerStoryPath };

export const siteNav = [
  {
    id: 'product',
    label: 'Product',
    columns: [
      {
        title: 'Platform',
        links: [
          ['Platform overview', '/ai-proposal-management-aec/'],
          ['How it works', '/#how-it-works'],
          ['Integrations', '/ai-proposal-management-aec/#connections'],
          ['Free RFP Grader', '/rfp-grader/'],
        ],
      },
      {
        title: 'Capabilities',
        links: [
          ['Go/no-go scoring', '/aec-go-no-go-scoring/'],
          ['Compliance matrix', '/rfp-compliance-matrix/'],
          ['Expert coordination', '/sme-coordination/'],
          ['Source-grounded drafting', '/source-grounded-proposal-drafting/'],
          ['Operational memory', '/aec-operational-memory/'],
        ],
      },
    ],
    feature: demoFeature,
  },
  {
    id: 'solutions',
    label: 'Solutions',
    columns: [
      {
        title: 'Leadership and growth',
        links: [
          ['Principals', '/#ps-principal'],
          ['BD and capture', '/#ps-bd'],
        ],
      },
      {
        title: 'Proposal and technical teams',
        links: [
          ['Marketing and proposal managers', '/#ps-pm'],
          ['Pre-con and subject-matter experts', '/#ps-sme'],
        ],
      },
    ],
    feature: storyFeature,
  },
  { id: 'pricing', label: 'Pricing', href: '/pricing/' },
  {
    id: 'resources',
    label: 'Resources',
    columns: [
      {
        title: 'Guides and comparisons',
        links: [
          ['State of AI in AEC 2027', '/state-of-ai-in-aec/'],
          ['Resource library', '/resources/'],
          ['Buyer’s guide', '/aec-proposal-software-guide/'],
          ['Best AEC proposal software', '/best-aec-proposal-software/'],
          ['Propagent vs Loopio', '/propagent-vs-loopio/'],
          ['Propagent vs Kantiv', '/propagent-vs-kantiv/'],
        ],
      },
      {
        title: 'Templates and tools',
        links: [
          ['Compliance matrix template', '/rfp-compliance-matrix/#worksheet'],
          ['Go/no-go worksheet', '/aec-go-no-go-scoring/#worksheet'],
          ['Worked RFQ example', '/aec-proposal-software-guide/#worked-example'],
          ['Free RFP Grader', '/rfp-grader/'],
        ],
      },
    ],
    feature: demoFeature,
  },
  {
    id: 'company',
    label: 'Company',
    columns: [
      {
        title: 'Propagent',
        links: [
          ['About', '/about/'],
          ['Press and media', '/press/'],
          ['Contact', '/#contact'],
        ],
      },
      {
        title: 'Trust',
        links: [
          ['Security and procurement', '/security/'],
          ['Privacy policy', '/privacy/'],
          ['Terms of service', '/terms/'],
        ],
      },
    ],
    feature: storyFeature,
  },
];

const escapeHtml = (value) => value
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;');

const chevron = '<svg class="site-nav-chevron" viewBox="0 0 12 12" width="10" height="10" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

const linkAttributes = (href, currentPath) => [
  `href="${escapeHtml(href)}"`,
  href === currentPath ? 'aria-current="page"' : '',
  /^https:\/\/(?!app\.propagent\.ai)/.test(href) ? 'target="_blank" rel="noopener"' : '',
].filter(Boolean).join(' ');

const renderFeaturePicture = ({ image, result }) => (image
  ? `<img class="site-nav-picture" src="${image}" alt="" width="560" height="300">`
  : `<span class="site-nav-picture site-nav-result"><span>First draft</span><strong>${escapeHtml(result[0])} <span aria-label="down to">→</span> ${escapeHtml(result[1])}</strong></span>`);

const renderDesktopItem = (item, currentPath) => {
  if (item.href) {
    return `<li class="site-nav-item"><a class="site-nav-top" ${linkAttributes(item.href, currentPath)}>${escapeHtml(item.label)}</a></li>`;
  }
  const panelId = `site-nav-${item.id}`;
  const columns = item.columns.map((column) => `
            <div class="site-nav-column">
              <p class="site-nav-heading">${escapeHtml(column.title)}</p>
              <ul>${column.links.map(([label, href]) => `
                <li><a class="site-nav-link" ${linkAttributes(href, currentPath)}>${escapeHtml(label)}</a></li>`).join('')}
              </ul>
            </div>`).join('');
  const { feature } = item;
  return `<li class="site-nav-item">
          <button class="site-nav-top" type="button" aria-expanded="false" aria-controls="${panelId}">${escapeHtml(item.label)}${chevron}</button>
          <div class="site-nav-panel" id="${panelId}"><div class="site-nav-grid">${columns}
            <a class="site-nav-feature" ${linkAttributes(feature.href, currentPath)}>${renderFeaturePicture(feature)}<span class="site-nav-feature-heading">${escapeHtml(feature.heading)} <span aria-hidden="true">→</span></span></a>
          </div></div>
        </li>`;
};

const renderMobileItem = (item, currentPath) => {
  if (item.href) return `<a class="site-menu-top" ${linkAttributes(item.href, currentPath)}>${escapeHtml(item.label)}</a>`;
  const groups = item.columns.map((column) => `<p class="site-nav-heading">${escapeHtml(column.title)}</p>${column.links.map(([label, href]) => `<a class="site-menu-link" ${linkAttributes(href, currentPath)}>${escapeHtml(label)}</a>`).join('')}`).join('');
  const { feature } = item;
  return `<details class="site-menu-group" name="site-menu"><summary class="site-menu-top">${escapeHtml(item.label)}${chevron}</summary><div class="site-menu-links">${groups}<a class="site-menu-link" ${linkAttributes(feature.href, currentPath)}>${escapeHtml(feature.heading)}</a></div></details>`;
};

export const renderTopbarInner = (currentPath = '') => `
    <div class="container topbar-inner">
      <a class="brand" href="/" aria-label="Propagent home">
        <img class="brand-logo" src="/propagent-logo-white.svg" alt="" width="200" height="19">
      </a>
      <nav class="site-nav" aria-label="Primary">
        <ul class="site-nav-list">
        ${siteNav.map((item) => renderDesktopItem(item, currentPath)).join('\n        ')}
        </ul>
      </nav>
      <div class="topbar-status">
        <a class="site-nav-login" href="${LOGIN}">Log in</a>
        <a href="${DEMO}" class="btn btn-primary btn-sm" aria-label="Book a Propagent demo"><span>Book a <span class="cta-long">Propagent </span>demo</span></a>
      </div>
      <details class="site-menu">
        <summary aria-label="Menu"><span class="site-menu-icon" aria-hidden="true"></span></summary>
        <nav class="site-menu-panel" aria-label="Mobile">
          ${siteNav.map((item) => renderMobileItem(item, currentPath)).join('\n          ')}
          <a class="site-menu-top site-menu-login" href="${LOGIN}">Log in</a>
        </nav>
      </details>
    </div>`;

export const renderTopbar = (currentPath = '') => `<header class="topbar">${renderTopbarInner(currentPath)}
  </header>`;

export const injectTopbar = (html, currentPath) => {
  if (html.split(topbarPlaceholder).length !== 2) throw new Error(`Expected exactly one ${topbarPlaceholder} in the page.`);
  return html.replace(topbarPlaceholder, () => renderTopbar(currentPath));
};
