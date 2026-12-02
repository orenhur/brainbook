import './style.css';
import { overview, headshot, frontCover, submissions, goals, projects, qualifications, reflections, brainbookReflection } from './content.js';

const escape = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]);

const photo = ({ src, alt }, attributes = '') =>
  `<img src="${escape(src)}" alt="${escape(alt)}" ${attributes}>`;

const sections = [['Home', 'home'], ['Brainbook', 'brainbook'], ['About Me', 'about'], ['Projects', 'projects'], ['Professional Experience', 'experience'], ['Learning Goals', 'goals']];
const labels = (keys) => keys.map((key) => `<a href="#goal-${key}">${goals[key]}</a>`).join('');
const submissionTitle = (submission, index) => submission.title || `Submission ${index + 1}`;
const pages = [
  ...(frontCover ? [{ image: frontCover, index: -1 }] : []),
  ...submissions.flatMap((submission, index) =>
    submission.pages.map((image) => ({ image, index }))),
];

function submissionEvidence(key) {
  const links = submissions.flatMap((submission, index) => submission.goals.includes(key)
    ? [`<a href="#brainbook" data-jump="${index}">${escape(submissionTitle(submission, index))}</a>`]
    : []);
  return links.join(' · ') || 'Brainbook evidence pending photo review.';
}

document.querySelector('#app').innerHTML = `
<header class="site-header" id="home">
  <div class="container header-inner">
    <a class="brand" href="#home"><span class="monogram">OH</span> Oren’s Brainbook</a>
    <button class="menu-toggle" type="button" aria-controls="navigation" aria-expanded="false">Menu</button>
    <nav id="navigation" aria-label="Main navigation">
      ${sections.map(([name, id]) => `<a href="#${id}">${name}</a>`).join('')}
    </nav>
  </div>
</header>
<main id="main">
  <section class="hero container">
    <div class="hero-copy">
      <p class="eyebrow"><span></span> CCA 220 AMAE · Miami University</p>
      <h1>Oren’s<br><em>Brainbook</em></h1>
      <p class="subtitle">A collection of ideas, experiences, and reflections shaping who I am becoming.</p>
      <div class="byline"><strong>Oren Hurwitz</strong><span>Miami University | Presidential Fellow | Class of 2030</span></div>
      <a class="button primary" href="#brainbook">Open the Brainbook <span aria-hidden="true">↗</span></a>
    </div>
    <figure class="hero-art">
      ${photo({ src: '/images/notebook.webp', alt: 'Illustration of a forest green cloth notebook beside a pencil' }, 'fetchpriority="high" width="1280" height="853"')}
      <figcaption>Notebook illustration</figcaption>
    </figure>
  </section>
  <section id="brainbook" class="reader-section">
    <div class="container">
      <div class="section-head"><p class="eyebrow">The journal</p><h2>Inside the Brainbook</h2><p>These photographed submissions document my ideas, observations, reflections, and personal development throughout CCA 220.</p><a href="#reflection">Read my BrainBook reflection</a></div>
      ${overview.length ? `<div class="overview">${overview.map((image) => photo(image, 'loading="lazy"')).join('')}</div>` : ''}
      <div class="reader" tabindex="0" aria-label="Brainbook reader. Use the left and right arrow keys to turn pages.">
        <div class="reader-toolbar">
          <button id="contents-button" type="button" aria-haspopup="dialog">☰ <span>Contents</span></button>
          <span id="submission-count" aria-live="polite"></span>
          <button id="zoom-button" type="button" aria-haspopup="dialog">⤢ <span>Enlarge</span></button>
        </div>
        <div class="book" id="book"></div>
        <div class="reader-controls">
          <button id="previous" type="button" aria-label="Previous page">←</button>
          <span id="page-count" aria-live="polite"></span>
          <button id="next" type="button" aria-label="Next page">→</button>
        </div>
      </div>
      <section class="brainbook-reflection" id="reflection" aria-labelledby="reflection-title">
        <h2 id="reflection-title">BrainBook Reflection Exercise</h2>
        <ol>
          ${brainbookReflection.map(([question, answer]) => `<li><h3>${escape(question)}</h3><p>${escape(answer)}</p></li>`).join('')}
        </ol>
      </section>
    </div>
  </section>
  <section id="about" class="container section about">
    <div class="portrait">${headshot ? photo(headshot, 'loading="lazy"') : '<p>Professional headshot pending</p>'}</div>
    <div><p class="eyebrow">About me</p><h2>Oren Hurwitz</h2>
      <p>I am a Presidential Fellow at Miami University, majoring in Marketing with minors in Entrepreneurship and Behavioral Health while pursuing a Healthcare Sales Certificate.</p>
      <p>I am passionate about the intersection of business, healthcare, and entrepreneurship. My goal is to pursue a career in healthcare sales while developing innovative health-focused ventures that improve individual and community well-being.</p>
      <p>Through entrepreneurial ventures, scientific research, community leadership, and professional experiences, I have developed strengths in relationship building, creative problem-solving, leadership, and strategic communication. I value curiosity, collaboration, continuous learning, and creating meaningful impact.</p>
    </div>
  </section>
  <section id="projects" class="section projects-section"><div class="container">
    <div class="section-head"><p class="eyebrow">Portfolio</p><h2>Selected projects</h2><p>Projects from coursework, ventures, research, and community leadership.</p></div>
    <div class="project-grid">${projects.map((project) => `
      <article class="project"><h3>${project.title}</h3><p>${project.description}</p>
        <details><summary>Contribution and learning</summary><p><strong>Contribution</strong> ${project.contribution}</p><p><strong>Learning connection</strong> ${project.significance}</p>
        ${(project.artifacts || []).map(({ href, label }) => `<p><a href="${escape(href)}">${escape(label)}</a></p>`).join('')}</details>
        <div class="tags">${labels(project.goals)}</div>
      </article>`).join('')}</div>
  </div></section>
  <section id="experience" class="container section">
    <div class="section-head"><p class="eyebrow">Qualifications</p><h2>Professional experience</h2></div>
    <div class="qualifications">${qualifications.map(([title, ...lines]) => `<article><h3>${title}</h3>${lines.map((line) => `<p>${line}</p>`).join('')}</article>`).join('')}</div>
  </section>
  <section id="goals" class="section goals-section"><div class="container">
    <div class="section-head"><p class="eyebrow">CCA 220 AMAE</p><h2>Learning goals</h2><p>Project connections and closing reflection are drafts for Oren’s review.</p></div>
    <div class="goal-grid">${Object.entries(goals).map(([key, title], index) => `
      <article id="goal-${key}"><h3>${title}</h3><p>${['Generating ideas, experimenting, and developing innovative solutions.', 'Evaluating sources, analyzing evidence, and communicating findings.', 'Working with teams, incorporating different perspectives, and contributing to shared goals.', 'Presenting ideas through writing, speaking, visual design, and interpersonal communication.'][index]}</p>
      <p>${reflections[key]}</p>
      <div class="goal-evidence">${submissionEvidence(key)}</div></article>`).join('')}</div>
    <div class="closing"><h3>Looking ahead</h3><p>Healthcare sales and health entrepreneurship both call for listening carefully, evaluating what people need, and communicating how a solution can help. Oren’s work in marketing, research, and venture development offers a foundation for pursuing those goals.</p></div>
  </div></section>
</main>
<footer><div class="container"><span>Oren Hurwitz · Miami University</span><a href="#home">Back to top ↑</a></div></footer>
<dialog id="contents" aria-labelledby="contents-title"><div class="dialog-header"><h2 id="contents-title">Contents</h2><button type="button" data-close aria-label="Close contents">×</button></div><ol>
  ${frontCover ? '<li><button type="button" data-jump="-1">Front cover</button></li>' : ''}
  ${submissions.map((submission, index) => `<li><button type="button" data-jump="${index}">${escape(submissionTitle(submission, index))}</button></li>`).join('')}
</ol></dialog>
<dialog id="zoom" aria-labelledby="zoom-title"><div class="dialog-header"><h2 id="zoom-title">Enlarged page</h2><button type="button" data-close aria-label="Close enlarged page">×</button></div><div id="zoom-image"></div></dialog>`;

let current = 0;
const select = (selector) => document.querySelector(selector);
const reader = select('.reader');
const book = select('#book');
const contents = select('#contents');
const zoom = select('#zoom');
const previous = select('#previous');
const next = select('#next');
const enlarge = select('#zoom-button');

function render(direction = '') {
  const { index, image } = pages[current];
  const submission = submissions[index];
  const title = submission ? submissionTitle(submission, index) : 'Front cover';
  book.innerHTML = `
    <div class="book-notes"><p class="eyebrow">Brainbook${submission ? ` / ${String(index + 1).padStart(2, '0')}` : ''}</p>
      <h3>${escape(title)}</h3>
      <p>${escape(submission?.summary || (submission ? (image ? 'Summary pending review.' : 'Original page photograph pending.') : 'The original green cover of Oren’s Brainbook.'))}</p>
      <div class="tags">${labels(submission?.goals ?? [])}</div>
    </div>
    <div class="book-page ${direction}">${image
      ? `<button class="page-image" type="button" aria-label="Enlarge ${escape(title)}">${photo(image)}</button>`
      : '<div class="paper-placeholder"><span aria-hidden="true">◇</span><p>Page awaiting photograph</p></div>'}</div>`;
  select('#submission-count').textContent = submission ? `Submission ${index + 1} of ${submissions.length}` : 'Front cover';
  select('#page-count').textContent = `Page ${current + 1} of ${pages.length}`;
  enlarge.disabled = !image;
  previous.disabled = current === 0;
  next.disabled = current === pages.length - 1;
  contents.querySelectorAll('[data-jump]').forEach((button) => {
    if (Number(button.dataset.jump) === index) button.setAttribute('aria-current', 'true');
    else button.removeAttribute('aria-current');
  });
}

function turn(step) {
  const target = current + step;
  if (target < 0 || target >= pages.length) return;
  const focused = document.activeElement;
  current = target;
  render(step > 0 ? 'turn-forward' : 'turn-back');
  if (focused.disabled || !focused.isConnected) reader.focus({ preventScroll: true });
}

function openZoom() {
  const { image } = pages[current];
  if (!image) return;
  select('#zoom-image').innerHTML = photo(image);
  zoom.showModal();
}

previous.addEventListener('click', () => turn(-1));
next.addEventListener('click', () => turn(1));
enlarge.addEventListener('click', openZoom);
book.addEventListener('click', (event) => {
  if (event.target.closest('.page-image')) openZoom();
});
select('#contents-button').addEventListener('click', () => contents.showModal());
document.querySelectorAll('[data-close]').forEach((button) => {
  button.addEventListener('click', () => button.closest('dialog').close());
});
document.querySelectorAll('[data-jump]').forEach((button) => {
  button.addEventListener('click', () => {
    const target = pages.findIndex(({ index }) => index === Number(button.dataset.jump));
    if (target !== current) {
      const direction = target > current ? 'turn-forward' : 'turn-back';
      current = target;
      render(direction);
    }
    if (contents.open) contents.close();
  });
});
reader.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    turn(event.key === 'ArrowRight' ? 1 : -1);
  }
});
let touchStart;
let lastSwipe = -Infinity;
book.addEventListener('click', (event) => {
  if (performance.now() - lastSwipe < 400) event.stopImmediatePropagation();
}, true);
book.addEventListener('touchstart', ({ touches }) => {
  touchStart = touches.length === 1 ? [touches[0].clientX, touches[0].clientY] : undefined;
}, { passive: true });
book.addEventListener('touchcancel', () => { touchStart = undefined; });
book.addEventListener('touchend', ({ changedTouches }) => {
  if (!touchStart) return;
  const [x, y] = touchStart;
  touchStart = undefined;
  const dx = changedTouches[0].clientX - x;
  const dy = changedTouches[0].clientY - y;
  if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) {
    lastSwipe = performance.now();
    turn(dx < 0 ? 1 : -1);
  }
}, { passive: true });

const menu = select('.menu-toggle');
menu.addEventListener('click', () => menu.setAttribute('aria-expanded', String(menu.getAttribute('aria-expanded') !== 'true')));
select('#navigation').addEventListener('click', (event) => {
  if (event.target.closest('a')) menu.setAttribute('aria-expanded', 'false');
});
render();
