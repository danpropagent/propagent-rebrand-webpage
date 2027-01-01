// State of AI in AEC report: findings are open to read; the full PDF is given after a short form.
// The PDF address is returned by functions/reportRequest.js, so it is not in this page's source.
// Keep the slug without a year so the next edition can use the same address.
export const reportMethodsPath = 'downloads/state-of-ai-in-aec-2027-methods-and-data.pdf';
export const reportPdfPath = 'downloads/state-of-ai-in-aec-2027.pdf';
export const reportImages = ['cover', 'answers', 'figures', 'maturity'].map((name) => `report/${name}.jpg`);
export const reportShareImage = 'report/share.png';

const answers = [
  ['Who is using AI, and for what?', '49.3%', 'of US construction businesses with 250 or more employees use AI, against 13.9% of those with one to four. Among EU construction firms with ten or more employees, use went from 10.8% to 22.8% in a year.'],
  ['What can AI actually do?', '95%', 'is the best score of ten AI models on reading the text in drawings, in one test. The best one counting doors had the right number on 39% of floor plans.'],
  ['Is it paying off?', '10.7%', 'of 103 mostly larger firms report a clear positive return, and 40.8% report pockets of success.'],
  ['What is it changing inside firms?', '75%', 'of US construction businesses using AI had not trained or hired staff, bought tools or services, or changed how they work for it in the past six months.'],
  ['Does it help win work?', '55%', 'of bids won on average at design and construction firms with mature technology, against 49% at less mature ones, in a software company’s survey. The effect of AI alone is still open.'],
  ['What do owners, boards and insurers expect?', '4,078', 'filings to use AI exclusions had been made by US insurers by July 31, 2026, mostly outside professional liability. Licensing boards that have spoken hold whoever seals the work responsible.'],
  ['What comes next?', '39%', 'of US contractors in one survey expect AI and robotics to automate repetitive or error-prone tasks within five years, and 25% expect less need for some jobs.'],
];
const bySize = [['1 to 4', 13.9], ['5 to 9', 18.8], ['10 to 19', 19.8], ['20 to 49', 24.6], ['50 to 99', 29.3], ['100 to 249', 37.1], ['250 or more', 49.3]];
const twoSurveys = [
  ['US architecture firms', [['In day-to-day operations', 74], ['“Actively engaging” with AI', 48]]],
  ['EU construction firms', [['Generative AI used systematically, larger firms weighted more', 64], ['Any listed technology, firms with ten or more employees', 22.8]]],
  ['US construction firms', [['New or increased use in a year, mostly association members', 61], ['Any use in the past two weeks, employers of all sizes', 15.6]]],
];

export const reportPage = {
  slug: 'state-of-ai-in-aec',
  template: 'report',
  title: 'State of AI in AEC 2027: Free Report | Propagent',
  navLabel: 'State of AI in AEC 2027',
  eyebrow: 'Free report, January 2027',
  h1: 'State of AI in AEC 2027',
  description: 'How many architecture, engineering and construction firms use AI, what it can do, whether it pays off, and what owners and insurers expect. Free 63-page report.',
  answer: 'Who uses AI in architecture, engineering and construction (AEC), what it can do, whether it pays off, and whether it helps firms win work. Seven questions, answered from national statistics, industry surveys, published tests, rules and public bid records.',
  datePublished: '2026-12-31',
  dateModified: '2026-12-31',
  image: reportShareImage,
  faqs: [
    ['How many AEC firms use AI?', 'It depends on who is asked, and what. Two surveys of US architecture firms give 74% and 48%. For US construction, the Census Bureau found 15.6% of employers had used AI in the past two weeks, while a survey of mostly association members found 61% with new or increased use in a year.'],
    ['Does AI help AEC firms win more work?', 'The published evidence does not settle it. In one software company’s survey, design and construction firms with mature technology won 55% of bids on average, against 49% at less mature firms, but that covers all technology. Another survey, of 90 people who work on bids in many industries, found no link between AI proposal tools and win rate.'],
    ['How was the report made?', 'AI carried out the research, from searching to drafting, under written rules. A program checked that the words behind each figure are in its source, apart from a few read from charts. No person graded the evidence. The Methods and data companion explains the work and lists the sources.'],
    ['Who publishes the report?', 'Propagent, which sells software for winning work in architecture, engineering and construction, and so has an interest in the findings on that subject. To report an error, write to team@propagent.ai.'],
  ],
  related: ['aec-proposal-software-guide', 'aec-go-no-go-scoring', 'rfp-compliance-matrix'],
};

const bar = (value, label) => `<div class="report-bar"><span class="report-bar-label">${label}</span><span class="report-bar-track"><span class="report-bar-fill" style="width:${value}%"></span></span><strong>${value}%</strong></div>`;
const field = (id, label, type, auto) => `<label for="report-${id}">${label}<input id="report-${id}" name="${id}" type="${type}" autocomplete="${auto}" maxlength="${id === 'email' ? 254 : 120}" required></label>`;

export const renderReportMain = (page, { escapeHtml, renderFaqs, related }) => `<main id="main" class="report-main">
    <header class="content-hero report-hero">
      <div class="container">
        <nav class="content-breadcrumb" aria-label="Breadcrumb"><a href="/">Propagent</a><span aria-hidden="true">/</span><a href="/resources/">Resources</a><span aria-hidden="true">/</span><span>${escapeHtml(page.navLabel)}</span></nav>
        <div class="report-hero-grid">
          <div data-direct-answer>
            <span class="mono-label">${escapeHtml(page.eyebrow)}</span>
            <h1>${escapeHtml(page.h1)}</h1>
            <p class="content-answer">${escapeHtml(page.answer)}</p>
            <img class="report-cover" src="/report/cover.jpg" width="620" height="802" alt="Cover of State of AI in AEC 2027, with a bar chart of US construction businesses using AI rising from 9.2% to 15.7% in a year">
          </div>
          <div class="report-form-card" id="download">
            <form id="report-form" novalidate>
              <h2>Get the full report</h2>
              <p>63 pages, free. It opens as soon as you send the form.</p>
              <div class="report-form-pair">${field('firstName', 'First name', 'text', 'given-name')}${field('lastName', 'Last name', 'text', 'family-name')}</div>
              ${field('email', 'Work email', 'email', 'email')}
              ${field('company', 'Company', 'text', 'organization')}
              ${field('jobTitle', 'Job title', 'text', 'organization-title')}
              <label class="report-hp" aria-hidden="true">Website<input name="website" type="text" tabindex="-1" autocomplete="off"></label>
              <button class="btn btn-primary btn-lg" type="submit">Get the report</button>
              <p class="report-form-status" id="report-status" role="status" aria-live="polite"></p>
              <p class="report-form-note">We use these details to give you the report, and we may contact you about it and about our software. See our <a href="/privacy/">privacy policy</a>.</p>
              <noscript><p>The form needs JavaScript. Write to <a href="mailto:team@propagent.ai">team@propagent.ai</a> and we will send you the report.</p></noscript>
            </form>
            <div class="report-done" id="report-done" tabindex="-1" hidden>
              <h2>Your report is ready</h2>
              <p>Thank you. Open it now, and save a copy to share with your team.</p>
              <a class="btn btn-primary btn-lg" id="report-link" target="_blank" rel="noopener">Open the report (PDF)</a>
            </div>
          </div>
        </div>
      </div>
    </header>
    <section class="content-section" id="findings">
      <div class="container">
        <h2>Seven short answers</h2>
        <ol class="report-answers">${answers.map(([q, n, t]) => `
          <li><h3>${q}</h3><strong>${n}</strong><p>${t}</p></li>`).join('')}
        </ol>
      </div>
    </section>
    <section class="content-section content-section--raised" id="size">
      <div class="container report-split">
        <div><h2>Larger firms use AI far more</h2><p>Share of US construction businesses that used AI in the last two weeks, by number of employees.</p><p class="report-source">US Census Bureau, average of the latest six survey rounds of 2026 (five for the largest group). Some neighboring groups are too close to separate.</p></div>
        <div class="report-bars">${bySize.map(([l, v]) => bar(v, l)).join('')}</div>
      </div>
    </section>
    <section class="content-section" id="figures">
      <div class="container report-split">
        <div><h2>Why published figures disagree</h2><p>Two surveys of the same industry can differ by 26 to 45 points, because they ask different firms different questions. For construction, the report relies on the official statistics.</p><p class="report-source">American Institute of Architects firm survey and AIA index; European Investment Bank and Eurostat; Associated General Contractors and US Census Bureau. The AIA index and the Associated General Contractors survey were made with a software seller.</p></div>
        <div>${twoSurveys.map(([who, rows]) => `<div class="report-bars report-group"><h3>${who}</h3>${rows.map(([l, v]) => bar(v, l)).join('')}</div>`).join('')}</div>
      </div>
    </section>
    <section class="content-section content-section--raised" id="inside">
      <div class="container">
        <h2>Inside the report</h2>
        <div class="report-pages">
          <figure><img loading="lazy" src="/report/answers.jpg" width="620" height="802" alt="Report page with seven short answers"><figcaption>The short version, on one page</figcaption></figure>
          <figure><img loading="lazy" src="/report/figures.jpg" width="620" height="802" alt="Report page comparing surveys of AI use by kind of firm"><figcaption>AI use by kind of firm</figcaption></figure>
          <figure><img loading="lazy" src="/report/maturity.jpg" width="620" height="802" alt="Report page on technology maturity and bids won"><figcaption>Technology and bids won</figcaption></figure>
        </div>
        <p class="report-inside-links"><a class="btn btn-primary" href="#download">Get the full report</a><a class="btn" href="/${reportMethodsPath}">Read the methods and data (PDF)</a></p>
      </div>
    </section>
    <section class="content-section" id="faq">
      <div class="container content-section-inner">
        <div class="content-section-heading"><span class="mono-label">Frequently asked questions</span><h2>About the report</h2></div>
        <div class="content-section-body">${renderFaqs(page.faqs)}</div>
      </div>
    </section>
    <section class="content-related">
      <div class="container"><span class="mono-label">Continue exploring</span><div class="content-related-links">${related.map((item) => `<a href="/${item.slug}/"><strong>${escapeHtml(item.navLabel)}</strong><span>${escapeHtml(item.description)}</span></a>`).join('\n')}</div></div>
    </section>
  </main>
  <script defer src="/report-form.js?v=20261231"></script>`;
