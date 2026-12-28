/*
 * HB Motion — installer for the existing Hamza Baksh Vite portfolio.
 * Run in project root: node HB-Motion.cjs
 * No packages required. Existing layout, routes and preloader are preserved.
 */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const cwd = process.cwd();
const htmlPath = path.join(cwd, 'index.html');
const srcDir = path.join(cwd, 'src');
const newFile = path.join(srcDir, 'hbMotion.js');
const marker = '<!-- HB Motion -->';
function fail(msg) { console.error('\nHB Motion: ' + msg); process.exit(1); }
if (!fs.existsSync(htmlPath) || !fs.existsSync(srcDir) || !fs.existsSync(path.join(cwd, 'package.json'))) {
  fail('Run this from the portfolio folder (E:\\Hamza-Baksh-Portfolio).');
}
const html = fs.readFileSync(htmlPath, 'utf8');
if (!/<\/body\s*>/i.test(html) || !/type\s*=\s*["']module["']/i.test(html)) {
  fail('This index.html does not look like the Vite application. No files changed.');
}

const motion = String.raw`/* HB Motion — progressive enhancement. No layout changes. */
(() => {
  if (window.__hbMotion || !Element.prototype.animate || !window.IntersectionObserver) return;
  window.__hbMotion = true;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const smooth = 'cubic-bezier(.22, .77, .22, 1)';
  const fast = 'cubic-bezier(.2, .7, .2, 1)';
  const rules = [
    { root: '.hbDev', items: [
      ['.dvTools', 'rise'], ['.dvCard', 'build'], ['.dvEmpty', 'rise']
    ]},
    { root: '.hbGallery', items: [
      ['.gFilters', 'rise'], ['.gGrid > button, .gGrid > article, .gGrid > a', 'design']
    ]},
    { root: '.hbPhoto', items: [
      ['.phTabs', 'rise'], ['.phHero', 'photo'], ['.phStrip > button', 'photoThumb'],
      ['.phLine, .phMore', 'rise']
    ]},
    { root: '.hbFilms', items: [
      ['.fTabs', 'rise'], ['.fHero', 'film'], ['.fLine', 'rise'], ['.fStrip > button', 'filmThumb']
    ]},
    { root: '.bwPage', items: [
      ['#bwEntries > button', 'print'], ['.bwMore', 'rise']
    ]},
    { root: '.hbAbout', items: [
      ['.abBio, .abFacts', 'rise'],
      ['.abRow > h2, .abRow > h3, .abRow > header', 'rise'],
      ['.abSchools > *, .abPractice > article', 'editorial'], ['.abEnd', 'rise']
    ]},
    { root: '.hbC', items: [
      ['h2, .hbCInfo, .hcInfo, .cInfo', 'rise'], ['form', 'editorial']
    ]}
  ];
  const candidates = rules.map(r => r.root).join(',');
  const homeItems = [
    ['.hbExtra .hxBio, .hbExtra .hxHeading, .hbExtra .hxInfo', 'rise'],
    ['.hbExtra .hxList > button, .hbExtra .hxList > a, .hbExtra .hxList > article', 'editorial']
  ];
  const sharedItems = [
    ['.hfCard.hfTalk, .hfTalk.hfCard', 'build'], ['.hfCard.hfBeyond, .hfBeyond.hfCard', 'print'],
    ['.hfCard', 'editorial'], ['.hfBottom', 'rise']
  ];
  let seen = new WeakSet();
  const active = new Map();
  const waiting = new Map();
  const dialogs = new WeakSet();
  let queued = 0;
  let lastPage = null;

  function frames(kind, index) {
    const side = index % 2 ? 1 : -1;
    switch (kind) {
      // Wipe reveals the actual existing text; no letter splitting or layout shift.
      case 'title': return [
        { opacity: .2, clipPath: 'inset(-12% 100% -12% -12%)', translate: '0 6px' },
        { opacity: 1, clipPath: 'inset(-12% -12% -12% -12%)', translate: '0 0' }
      ];
      case 'build': return [
        { opacity: .25, translate: '0 24px', scale: '.985' },
        { opacity: 1, translate: '0 0', scale: '1' }
      ];
      case 'design': return [
        { opacity: .35, clipPath: 'inset(5% 5% 5% 5%)', translate: '0 11px' },
        { opacity: 1, clipPath: 'inset(-10% -10% -10% -10%)', translate: '0 0' }
      ];
      case 'photo': return [
        { opacity: .32, scale: '.98', translate: '0 9px' },
        { opacity: 1, scale: '1', translate: '0 0' }
      ];
      case 'photoThumb': return [
        { opacity: .25, scale: '.96' },
        { opacity: 1, scale: '1' }
      ];
      case 'film': return [
        { opacity: .3, clipPath: 'inset(3% 0 3% 0)', translate: '0 14px' },
        { opacity: 1, clipPath: 'inset(-5% -5% -5% -5%)', translate: '0 0' }
      ];
      case 'filmThumb': return [
        { opacity: .35, translate: '12px 0' },
        { opacity: 1, translate: '0 0' }
      ];
      // Move independently of the original rotated poster transforms.
      case 'print': return [
        { opacity: .25, translate: (side * 13) + 'px 17px', scale: '.985' },
        { opacity: 1, translate: '0 0', scale: '1' }
      ];
      case 'editorial': return [
        { opacity: .35, translate: '0 13px' },
        { opacity: 1, translate: '0 0' }
      ];
      case 'dialog': return [
        { opacity: .55, scale: '.99' }, { opacity: 1, scale: '1' }
      ];
      default: return [
        { opacity: .35, translate: '0 16px' },
        { opacity: 1, translate: '0 0' }
      ];
    }
  }
  const duration = { title: 620, build: 480, design: 510, photo: 550, photoThumb: 350, film: 560, filmThumb: 350, print: 530, editorial: 440, rise: 420, dialog: 230 };

  function play(el, kind, i = 0, delay = 0) {
    if (reduced.matches || !el.isConnected || (kind !== 'dialog' && el.contains(document.activeElement))) return;
    // Do not override existing CSS entrance / hover animations, especially on Home.
    if (el.getAnimations && el.getAnimations().some(a => a.playState === 'running' || a.pending)) return;
    const style = getComputedStyle(el);
    if (style.visibility === 'hidden' || style.display === 'none' || Number(style.opacity) < .1) return;
    try {
      const a = el.animate(frames(kind, i), {
        duration: duration[kind] || 420,
        delay: Math.min(delay, 150),
        easing: kind === 'dialog' ? fast : smooth,
        fill: 'backwards'
      });
      active.set(el, a);
      const clear = () => { if (active.get(el) === a) active.delete(el); };
      a.onfinish = a.oncancel = clear;
    } catch (_) { /* Never hide content or block navigation if motion is unavailable. */ }
  }

  const io = new IntersectionObserver(entries => {
    let i = 0;
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const el = entry.target;
      const item = waiting.get(el);
      io.unobserve(el);
      waiting.delete(el);
      if (item) play(el, item.kind, item.index, (i++ % 4) * 42);
    }
  }, { rootMargin: '0px 0px 20px 0px', threshold: .04 });

  function enqueue(el, kind, index) {
    if (!el || seen.has(el) || el.closest('dialog')) return;
    seen.add(el);
    if (reduced.matches) return;
    if (kind === 'title') {
      play(el, kind, index, index * 90);
      return;
    }
    waiting.set(el, { kind, index });
    io.observe(el);
  }

  function heading(scope, home = false) {
    const h = scope.querySelector('h1') || (!home && scope.querySelector('h2'));
    if (!h || seen.has(h)) return;
    // Preserve the original hero animation if the heading or its children already run one.
    if (home && [h, ...h.children].some(e => {
      const s = getComputedStyle(e);
      return s.animationName !== 'none' || (e.getAnimations && e.getAnimations().some(a => a.playState === 'running' || a.pending));
    })) { seen.add(h); return; }
    const svg = h.querySelector(':scope > svg');
    const em = h.querySelector(':scope > em');
    if (svg) {
      seen.add(h);
      enqueue(svg, 'title', 0);
      if (em) enqueue(em, 'title', 1);
    } else {
      enqueue(h, 'title', 0);
    }
  }

  function scanItems(scope, list) {
    for (const [selector, kind] of list) {
      scope.querySelectorAll(selector).forEach((el, i) => enqueue(el, kind, i));
    }
  }

  function scan() {
    queued = 0;
    // Clear observers/animations belonging to a previous unmounted route.
    for (const el of waiting.keys()) {
      if (!el.isConnected) { io.unobserve(el); waiting.delete(el); }
    }
    for (const [el, a] of active) {
      if (!el.isConnected) { a.cancel(); active.delete(el); }
    }
    const app = document.getElementById('root') || document.body;
    const page = app.querySelector(candidates);
    const hero = app.querySelector('.hero, #home');
    const current = page || hero || app;
    if (lastPage && current !== lastPage) {
      for (const [el, a] of active) {
        if (!el.isConnected || lastPage.contains(el)) { a.cancel(); active.delete(el); }
      }
    }
    lastPage = current;
    if (page) {
      const rule = rules.find(r => page.matches(r.root));
      heading(page);
      scanItems(page, rule.items);
    } else {
      // The Home poster collage has its own bespoke entrance; leave it intact.
      if (hero) heading(hero, true);
      scanItems(app, homeItems);
    }
    scanItems(app, sharedItems);
    // Existing native dialogs keep their focus and modal behavior.
    for (const dialog of app.querySelectorAll('dialog')) {
      if (dialog.open && !dialogs.has(dialog)) {
        dialogs.add(dialog);
        play(dialog, 'dialog');
      } else if (!dialog.open) dialogs.delete(dialog);
    }
  }

  function schedule() {
    if (!queued) queued = requestAnimationFrame(scan);
  }
  const observer = new MutationObserver(schedule);
  observer.observe(document.getElementById('root') || document.body, {
    childList: true, subtree: true, attributes: true, attributeFilter: ['open']
  });
  window.addEventListener('hashchange', schedule, { passive: true });
  window.addEventListener('popstate', schedule, { passive: true });
  // Cancel motion instantly if the user interacts with a moving control.
  function stopInteraction(event) {
    for (const [el, a] of active) {
      if (el.contains(event.target)) { a.cancel(); active.delete(el); }
    }
  }
  document.addEventListener('focusin', stopInteraction, true);
  document.addEventListener('pointerdown', stopInteraction, true);
  const preference = () => {
    if (reduced.matches) {
      io.disconnect();
      waiting.clear();
      for (const a of active.values()) a.cancel();
      active.clear();
    } else {
      seen = new WeakSet();
      schedule();
    }
  };
  if (reduced.addEventListener) reduced.addEventListener('change', preference);
  else if (reduced.addListener) reduced.addListener(preference);
  schedule();
})();
`;

if (html.includes(marker) && !/src=["']\/src\/hbMotion\.js["']/.test(html)) {
  fail('An incomplete HB Motion marker already exists. No files changed.');
}
if (fs.existsSync(newFile) && !fs.readFileSync(newFile, 'utf8').startsWith('/* HB Motion — progressive enhancement.')) {
  fail('src/hbMotion.js already exists and is not an HB Motion file. No files changed.');
}
const updated = html.includes(marker) ? html :
  html.replace(/<\/body\s*>/i, marker + '\n    <script type="module" src="/src/hbMotion.js"></script>\n  </body>');
const backup = path.join(cwd, 'hb-motion-backups', new Date().toISOString().replace(/[:.]/g, '-'));
try {
  fs.mkdirSync(backup, { recursive: true });
  fs.copyFileSync(htmlPath, path.join(backup, 'index.html'));
  if (fs.existsSync(newFile)) fs.copyFileSync(newFile, path.join(backup, 'hbMotion.js'));
  fs.writeFileSync(newFile, motion, 'utf8');
  fs.writeFileSync(htmlPath, updated, 'utf8');
} catch (err) {
  fail(err.message + '\nBackup location: ' + backup);
}
console.log('\nHB Motion installed successfully.');
console.log('Updated: index.html, src/hbMotion.js');
console.log('Backup: ' + backup);
console.log('Run npm run dev to preview before publishing.\n');
