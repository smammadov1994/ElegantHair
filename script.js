/* =========================================================
   1. EDIT ME — every real-world detail lives here.
   Leave a value as '' to keep its dotted placeholder on the page.
   ========================================================= */
const SITE = {
  name: 'Marta',   // her first name
  salon: 'Phenix Salon Suites',       // the salon her chair is in
  street: '18216 Preston Rd, Suite 119',
  city: 'Dallas',
  phone: '(203) 550-0563',
  instagram: '',   // handle without @
  email: '',       // where booking requests should go
  booking: 'https://book.squareup.com/appointments/gkcf3pbfjyxh00/location/L6MQ8P9DFE6GV' // her Square booking page
};
const FALLBACK = { name: 'Her Name', salon: 'Salon Name', street: 'Street name', city: 'City', phone: 'Phone number', instagram: '@handle' };

/* Services and prices from her list (Dec 2026). sq = the service's id on her Square booking page. */
const CATS = [
  { id: 'cuts', name: 'Cuts', slot: '05', file: '05-cat-cuts.jpg', label: 'Category · cuts', blurb: 'Haircuts for women and men, and a shampoo and blow-dry on its own.' },
  { id: 'colour', name: 'Color', slot: '06', file: '06-cat-colour.jpg', label: 'Category · color', blurb: 'Root touch-ups, all-over color and a gloss to refresh it between appointments.' },
  { id: 'highlights', name: 'Highlights', slot: '07', file: '10-work-balayage.jpg', label: 'Category · highlights', blurb: 'Foils, balayage and a face-framing money piece, toned to suit you.' },
  { id: 'care', name: 'Care & wax', slot: '08', file: '08-cat-care.jpg', label: 'Category · care & waxing', blurb: 'A conditioning treatment for your hair, and quick facial waxing.' }
];
const SERVICES = [
  { c: 'cuts', n: "Women's haircut", sq: '7IVFFPSLRH7UETN4LVXL65M7', p: '$50', t: '', d: 'A cut shaped to how your hair falls.', f: 'A reshape or a regular trim.', s: ['Talk through what you want', 'Cut', 'Style'] },
  { c: 'cuts', n: "Men's haircut", sq: 'AIL633WRY5Y5NBIRDXCMIUCQ', p: '$30', t: '', d: 'Scissor or clipper cut, tidied at the neck.', f: 'Short to medium styles.', s: ['Quick consultation', 'Cut and neckline tidy', 'Style'] },
  { c: 'cuts', n: 'Shampoo & blow-dry', sq: 'GQZV7DANIZ3SXI6DXE7R7Y3Y', p: '$35', t: '', d: 'A wash and a smooth or bouncy blow-dry.', f: 'An event, an interview, or just a good hair day.', s: ['Shampoo', 'Blow-dry', 'Finish'] },
  { c: 'colour', n: 'Root touch-up + blow-dry', sq: 'TIW6CJ2IZNMM5WWP6C6K265S', p: '$75', t: '', d: 'Regrowth color matched to your lengths, finished with a blow-dry.', f: 'Covering greys or regrowth.', s: ['Shade match', 'Root color', 'Wash and blow-dry'] },
  { c: 'colour', n: 'All-over color', sq: 'P4MXZM5P5KFJW7BIHLVHZGTY', p: '$90', t: '', d: 'One shade, roots to ends.', f: 'A complete change or refreshing faded color.', s: ['Shade choice', 'Full application', 'Rinse'] },
  { c: 'colour', n: 'All-over color + blow-dry', sq: 'YCFTS3TTISD6TEHG536F3DQJ', p: '$110', t: '', d: 'All-over color, finished with a blow-dry.', f: 'Leaving with color and style done.', s: ['Shade choice', 'Full application', 'Wash and blow-dry'] },
  { c: 'colour', n: 'Toner / gloss', sq: 'YOSYISEBDME5KUINMQQTIHML', p: '$40', t: '', d: 'A sheer color refresh that adds shine.', f: 'Brassy blondes and dull color between appointments.', s: ['Shade choice', 'Toner or gloss at the basin', 'Rinse'] },
  { c: 'highlights', n: 'Partial highlights', sq: 'SOY57OP66VU54DMJ4KKEMFRG', p: '$100', t: '', d: 'Highlights through the top and around the face.', f: 'Adding brightness where it shows most.', s: ['Placement plan', 'Foils', 'Rinse'] },
  { c: 'highlights', n: 'Full highlights', sq: 'TCTC2HI3NFEQWMHI3WTO46OP', p: '$140', t: '', d: 'Highlights through the whole head.', f: 'All-over brightness and dimension.', s: ['Placement plan', 'Foils, full head', 'Rinse'] },
  { c: 'highlights', n: 'Full highlights + toner', sq: 'UXA2TX5GFDGJAFOR5N2A5NEM', p: '$165', t: '', d: 'Full highlights, toned to the shade you want.', f: 'Blondes who want the tone just right.', s: ['Placement plan', 'Foils, full head', 'Toner'] },
  { c: 'highlights', n: 'Balayage', sq: 'V6JYIRGBVFGO566X47R2GXFE', p: '$150–$200', t: '', d: 'Hand-painted lightness that grows out softly. Price depends on length and thickness.', f: 'Low-maintenance brightness with no hard regrowth line.', s: ['Placement plan', 'Hand-painted lightener', 'Tone and rinse'] },
  { c: 'highlights', n: 'Money piece', sq: 'M5PTJJLOMBVLRQEOWM5WQ7Q2', p: '$65–$85', t: '', d: 'Bright face-framing pieces at the front.', f: 'A quick lift around the face.', s: ['Choose the shade', 'Lighten the front sections', 'Tone and rinse'] },
  { c: 'care', n: 'Hair treatment', sq: 'K62CURHP5VL5OJGF54WR2MR7', p: '$25', t: '', d: 'A conditioning treatment for softer, shinier hair.', f: 'Dry, colored or heat-styled hair.', s: ['Hair check', 'Treatment', 'Rinse'] },
  { c: 'care', n: 'Eyebrow waxing', sq: 'UHFP4SHDLSDEGED7RLPV6WSK', p: '$15', t: '', d: 'Brows shaped and tidied with wax.', f: 'Clean, defined brows.', s: ['Agree the shape', 'Wax', 'Soothe'] },
  { c: 'care', n: 'Upper lip waxing', sq: 'YBODIOMCUYV67WJI5G7KMAVD', p: '$10', t: '', d: 'Quick upper lip wax.', f: 'Smooth skin in minutes.', s: ['Wax', 'Soothe'] },
  { c: 'care', n: 'Chin waxing', sq: '2S57G36JJC46UWNPINKGBO5O', p: '$12', t: '', d: 'Quick chin wax.', f: 'Smooth skin in minutes.', s: ['Wax', 'Soothe'] },
  { c: 'care', n: 'Full face waxing', sq: 'LA4BNAPZ3M4QHKNBZLK7VZOX', p: '$35', t: '', d: 'Brows, lip, chin and cheeks in one visit.', f: 'Everything done at once.', s: ['Agree the brow shape', 'Wax', 'Soothe'] }
];

/* =========================================================
   2. helpers
   ========================================================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const wide = matchMedia('(min-width: 901px)');

/* fill placeholders */
$$('[data-fill]').forEach(el => {
  const k = el.dataset.fill, v = SITE[k];
  if (v) el.textContent = k === 'instagram' ? '@' + v : v;
  else { el.textContent = FALLBACK[k]; el.classList.add('is-ph'); }
});
$$('[data-href]').forEach(a => {
  const k = a.dataset.href;
  if (k === 'phone' && SITE.phone) a.href = 'tel:+1' + SITE.phone.replace(/\D/g, '');
  if (k === 'instagram' && SITE.instagram) { a.href = 'https://instagram.com/' + SITE.instagram; a.target = '_blank'; a.rel = 'noopener'; }
});
if (!SITE.instagram) {
  // no handle yet: drop the Instagram row and point the gallery's last panel at booking instead
  document.querySelector('.info [data-href="instagram"]')?.closest('.rv')?.remove();
  const end = document.querySelector('.work__end');
  if (end) end.innerHTML = '<p>Like what you see?</p><a class="ulink" href="#book">Book with Marta</a>';
}
$('#yr').textContent = new Date().getFullYear();

/* photo placeholders: show the slot label, swap in the real file when it exists */
function mountPh(el) {
  if (el.dataset.ready) return; el.dataset.ready = 1;
  const tag = document.createElement('span');
  tag.className = 'ph__tag';
  tag.textContent = el.classList.contains('pill') ? el.dataset.slot : `IMG-${el.dataset.slot} · ${el.dataset.label} · ${el.dataset.size}`;
  el.append(tag);
  if (!el.dataset.src) return;
  const img = new Image();
  img.alt = el.dataset.alt || '';
  img.onload = () => { el.prepend(img); el.classList.add('is-loaded'); };
  img.src = el.dataset.src;
}
const phHTML = (slot, label, size, file, tone, alt = '') =>
  `<div class="ph ph--${tone}" data-slot="${slot}" data-label="${label}" data-size="${size}" data-src="assets/img/${file}" data-alt="${alt}"></div>`;

/* =========================================================
   3. services: tabs, grid, drawer
   ========================================================= */
const tabs = $('#tabs'), grid = $('#grid'), drawer = $('#drawer'), sel = $('#f-service');
const count = id => SERVICES.filter(s => id === 'all' || s.c === id).length;
tabs.innerHTML = [{ id: 'all', name: 'All' }, ...CATS].map((c, i) =>
  `<button class="tab" role="tab" data-cat="${c.id}" aria-selected="${i === 0}"><i></i><b>${c.name}</b><small>${count(c.id)} services</small></button>`).join('');

function renderGrid(cat, animate) {
  const list = SERVICES.filter(s => cat === 'all' || s.c === cat);
  const C = CATS.find(c => c.id === cat);
  const cards = list.map(s => `<button class="card" data-i="${SERVICES.indexOf(s)}">
    <h4>${s.n}</h4><span class="card__price">${s.p}</span><span class="card__desc">${s.d}</span>
    <span class="card__foot">${s.t ? `<span class="card__time">${s.t}</span>` : '<span></span>'}<span class="card__go">Details <svg width="18" height="8" viewBox="0 0 18 8"><path d="M0 4h16M13 1l3 3-3 3" fill="none" stroke="currentColor" stroke-width="1.2"/></svg></span></span></button>`);
  const tile = `<div class="tile">${C ? phHTML(C.slot, C.label, '1400×1400', C.file, 'deep') : phHTML('04', 'Services · hands at work', '1400×1400', '04-services.jpg', 'deep', 'Hands cutting hair with scissors and comb')}</div>`;
  const ask = `<a class="card" href="#book" data-pick="consult" style="${cat === 'all' ? 'grid-column:span 2' : ''}"><h4>Not listed?</h4><span class="card__desc">Anything not on the list is quoted after a quick consultation.</span><span class="card__foot"><span></span><span class="card__go" style="opacity:1;transform:none">Ask Marta</span></span></a>`;
  cards.splice(cat === 'all' ? 4 : 2, 0, tile);
  if (cat === 'all' || list.length === 3) cards.push(ask);
  grid.innerHTML = cards.join('');
  [...grid.children].forEach((el, i) => el.style.setProperty('--i', i));
  $$('.ph', grid).forEach(mountPh);
  $('#svcTitle').textContent = C ? C.name : 'All services';
  $('#svcBlurb').textContent = C ? C.blurb : 'Her current prices. Pick a service to see what it involves and who it suits.';
  if (animate && !calm) { grid.classList.remove('is-swap'); void grid.offsetWidth; grid.classList.add('is-swap'); }
}
renderGrid('all');
tabs.addEventListener('click', e => {
  const b = e.target.closest('.tab'); if (!b) return;
  $$('.tab', tabs).forEach(t => t.setAttribute('aria-selected', t === b));
  renderGrid(b.dataset.cat, true);
});

sel.insertAdjacentHTML('beforeend', '<option value="consult">Not sure yet, talk to Marta first</option>' +
  CATS.map(c => `<optgroup label="${c.name}">${SERVICES.filter(s => s.c === c.id).map(s => `<option>${s.n}</option>`).join('')}</optgroup>`).join(''));

grid.addEventListener('click', e => {
  const card = e.target.closest('button.card'); if (!card) return;
  const s = SERVICES[card.dataset.i], C = CATS.find(c => c.id === s.c);
  $('#dMedia').innerHTML = phHTML(C.slot, C.label, '1400×1400', C.file, 'deep');
  $$('.ph', drawer).forEach(mountPh);
  $('#dCat').textContent = C.name; $('#dTitle').textContent = s.n;
  $('#dPrice').textContent = s.p; $('#dTime').textContent = s.t;
  $('#dDesc').textContent = s.d; $('#dFor').textContent = s.f;
  $('#dSteps').innerHTML = s.s.map(x => `<li>${x}</li>`).join('');
  $('#dBook').dataset.pick = s.n;
  drawer.showModal();
});
$('#dClose').onclick = () => drawer.close();
drawer.addEventListener('click', e => { if (e.target === drawer) drawer.close(); });
/* booking: book links open her Square booking page in a new tab (straight to the service when we know it);
   "consult" opens the text-Marta form instead. Square won't run inside an iframe, so no in-page panel. */
const alt = $('#bookAlt');
function bookingUrl(name) {
  const s = SERVICES.find(x => x.n === name);
  return SITE.booking + '/services' + (s && s.sq ? '/' + s.sq : '');
}
document.addEventListener('click', e => {
  const a = e.target.closest('[data-pick], [data-book], a[href="#book"]'); if (!a || a.closest('#bookAlt')) return;
  const pick = a.dataset.pick;
  if (pick === 'consult' || !SITE.booking) {
    e.preventDefault(); if (drawer.open) drawer.close();
    if (pick) sel.value = pick;
    alt.open = true;
    $('#book').scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
    return;
  }
  // a real link click (not window.open), so pop-up blockers leave it alone
  a.href = bookingUrl(pick); a.target = '_blank'; a.rel = 'noopener';
  if (drawer.open) setTimeout(() => drawer.close(), 0);
});

/* =========================================================
   4. booking form
   ========================================================= */
const form = $('#bookForm'), msg = $('#formMsg');
form.addEventListener('submit', e => {
  e.preventDefault();
  let bad = null;
  $$('[required]', form).forEach(f => {
    const wrap = f.closest('.field'); $('small', wrap)?.remove();
    const ok = f.value.trim().length > 1; wrap.classList.toggle('is-err', !ok);
    if (!ok) { wrap.insertAdjacentHTML('beforeend', `<small>Please add your ${f.name === 'service' ? 'service' : f.name}.</small>`); bad ??= f; }
  });
  if (bad) { bad.focus(); msg.textContent = ''; return; }
  const d = Object.fromEntries(new FormData(form));
  if (SITE.email) {
    const body = `Name: ${d.name}\nPhone: ${d.phone}\nService: ${d.service}\nPreferred time: ${d.when || '-'}\nNote: ${d.note || '-'}`;
    location.href = `mailto:${SITE.email}?subject=${encodeURIComponent('Booking request: ' + d.service)}&body=${encodeURIComponent(body)}`;
    msg.textContent = 'Your email app should open with the request ready to send.';
  } else if (SITE.phone) {
    const body = `Hi ${SITE.name || ''}, I'd like to book ${d.service === 'consult' ? 'a consultation' : d.service}.${d.when ? ' Preferred time: ' + d.when + '.' : ''}${d.note ? ' ' + d.note : ''} - ${d.name}, ${d.phone}`;
    location.href = `sms:+1${SITE.phone.replace(/\D/g, '')}?&body=${encodeURIComponent(body)}`;
    msg.textContent = `Your messages app should open with the request ready to send to ${SITE.phone}. On a computer, just call or text that number.`;
  } else {
    msg.textContent = 'This form is not connected to an inbox yet. Please call or text to book.';
  }
});

/* =========================================================
   5. text splitting
   ========================================================= */
function wrapWords(root, cls, inner) {
  let i = 0;
  const walk = node => {
    [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.append(' '); return; }
          const w = document.createElement('span'); w.className = cls; w.style.setProperty('--i', i++);
          if (inner) { const wi = document.createElement('span'); wi.className = inner; wi.textContent = part; wi.style.setProperty('--i', i - 1); w.append(wi); }
          else w.textContent = part;
          frag.append(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && n.tagName !== 'BR') {
        if (n.classList.contains('pill')) { n.classList.add(cls === 'lw' ? 'lw' : 'rvp'); n.style.setProperty('--i', i++); }
        else walk(n);
      }
    });
  };
  walk(root); return i;
}
$$('[data-split]').forEach(h => wrapWords(h, 'w', 'wi'));
const lightH = $('[data-light]'); const lightN = wrapWords(lightH, 'lw'); const lightW = $$('.lw', lightH);

$$('[data-chars]').forEach(el => {
  let i = 0; const base = el.closest('.hero') ? '250ms' : '0ms';
  const targets = $$('.line', el).length ? $$('.line', el) : [el];
  targets.forEach(t => {
    const txt = t.textContent; t.textContent = '';
    [...txt].forEach(c => { const s = document.createElement('span'); s.className = 'ch'; s.textContent = c === ' ' ? ' ' : c; s.style.setProperty('--i', i++); s.style.setProperty('--base', base); t.append(s); });
  });
});

/* fit display lines to the full content width */
function fit() {
  $$('[data-fit]').forEach(el => {
    const p = el.parentElement, cs = getComputedStyle(p);
    const avail = p.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    el.style.fontSize = '100px';
    const lines = $$('.line', el);
    const stacked = lines.length && !wide.matches;
    lines.forEach(l => l.style.width = stacked ? 'max-content' : '');
    const w = stacked ? Math.max(...lines.map(l => l.getBoundingClientRect().width)) : el.getBoundingClientRect().width;
    el.style.fontSize = (100 * avail / w * 0.995) + 'px';
  });
}

/* =========================================================
   6. reveal on scroll
   ========================================================= */
$$('.rv').forEach(el => { const sibs = $$(':scope > .rv', el.parentElement); el.style.setProperty('--d', Math.max(0, sibs.indexOf(el))); });
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
$$('.rv, [data-split], [data-reveal-chars]').forEach(el => io.observe(el));
/* a fully clipped element never intersects, so a wipe is triggered by its parent */
const wipeIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { $$(':scope > .wipe', e.target).forEach(w => w.classList.add('in')); wipeIO.unobserve(e.target); } }), { threshold: 0.1 });
$$('.wipe').forEach(el => wipeIO.observe(el.parentElement));

/* photo chapters */
const steps = $$('#steps .step'), chapPh = $$('#chapMedia .ph'); let chap = 0;
const stepIO = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const i = steps.indexOf(e.target); if (i === chap) return;
  chapPh.forEach((p, k) => { p.classList.toggle('was-on', k === chap); p.classList.toggle('is-on', k === i); });
  steps.forEach((s, k) => s.classList.toggle('is-on', k === i));
  $('#chapNum').textContent = '0' + (i + 1); chap = i;
}), { rootMargin: '-48% 0px -48% 0px' });
steps.forEach(s => stepIO.observe(s));

/* =========================================================
   7. scroll-driven motion
   ========================================================= */
const nav = $('#nav'), bar = $('#bar'), heroMedia = $('[data-hero-media]'), heroTitle = $('.hero__title');
const hs = $('[data-hscroll]'), track = $('[data-htrack]'), par = $$('[data-parallax]'), bookSec = $('#visit'), v1 = $('.visit1');
let lastY = 0, vh = innerHeight, ticking = false, hDist = 0, vel = 0, stops = null;

function measure() {
  vh = innerHeight; fit();
  hDist = Math.max(0, track.scrollWidth - innerWidth);
  if (wide.matches) { stops = null; hs.style.height = (vh + hDist + vh * 0.4) + 'px'; }
  else {
    // phones: stop on each photo, centred, before sliding to the next
    const tl = track.getBoundingClientRect().left;
    stops = [0, ...$$('.shot', track).map(s => { const r = s.getBoundingClientRect(); return Math.min(hDist, Math.max(0, r.left - tl + r.width / 2 - innerWidth / 2)); }), hDist];
    hs.style.height = (vh + (stops.length - 1) * vh * 0.95 + vh * 0.4) + 'px';
  }
  update();
}
function update() {
  ticking = false;
  const y = scrollY; vel = y - lastY;
  nav.classList.toggle('is-solid', y > vh - 90);
  const v1r = v1.getBoundingClientRect(), inV1 = !wide.matches && v1r.top < vh && v1r.bottom > 0;
  nav.classList.toggle('is-hidden', y > vh && vel > 0 && !inV1 && !document.body.classList.contains('menu-open'));
  if (vel < 0) nav.classList.remove('is-hidden');
  bar.classList.toggle('is-on', y > vh * 0.7 && bookSec.getBoundingClientRect().top > vh * 0.6);
  lastY = y;

  { const r = hs.getBoundingClientRect();
    let x;
    if (stops) {
      const n = stops.length - 1, t = clamp((-r.top - vh * 0.2) / (r.height - vh * 1.4)) * n;
      const i = Math.min(n - 1, Math.floor(t)), f = t - i;
      const e = f < 0.55 ? 0 : (k => k * k * (3 - 2 * k))((f - 0.55) / 0.45);
      x = stops[i] + (stops[i + 1] - stops[i]) * e;
    } else x = clamp((-r.top - vh * 0.2) / hDist) * hDist;
    track.style.transform = `translate3d(${-x}px,0,0)`; }
  if (calm) return;
  if (y < vh * 1.2) {
    heroMedia.style.transform = `translate3d(0,${y * 0.1}px,0)`;
    heroTitle.style.transform = `translate3d(0,${y * -0.06}px,0)`;
  }
  const lr = lightH.getBoundingClientRect();
  const p = clamp((vh * 0.82 - lr.top) / (lr.height + vh * 0.25));
  lightW.forEach((w, i) => w.style.opacity = clamp(p * (lightN + 3) - i, 0.14, 1));
  par.forEach(el => {
    const r = el.getBoundingClientRect(), cur = el._y || 0;
    if (r.bottom - cur < -200 || r.top - cur > vh + 200) return;
    const mid = r.top - cur + r.height / 2 - vh / 2;
    el._y = mid * parseFloat(el.dataset.parallax);
    el.style.transform = `translate3d(0,${el._y.toFixed(1)}px,0)`;
  });
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
let lastW = innerWidth;
addEventListener('resize', () => { if (wide.matches || innerWidth !== lastW) { lastW = innerWidth; measure(); } });

/* marquee: drifts on its own, leans into the scroll direction */
const mq = $('[data-marquee]'); let mx = 0, dir = -1;
function drift() {
  if (Math.abs(vel) > 1) dir = vel > 0 ? -1 : 1;
  mx += dir * (0.5 + Math.min(Math.abs(vel), 60) * 0.12);
  const half = mq.scrollWidth / 2;
  if (mx <= -half) mx += half; if (mx > 0) mx -= half;
  mq.style.transform = `translate3d(${mx}px,0,0)`;
  vel *= 0.9; requestAnimationFrame(drift);
}
if (!calm) requestAnimationFrame(drift);

/* =========================================================
   8. menu + start
   ========================================================= */
const menu = $('#menu'), menuBtn = $('#menuBtn');
function setMenu(open) {
  menu.hidden = false; menu.classList.toggle('is-open', open); document.body.classList.toggle('menu-open', open);
  menuBtn.setAttribute('aria-expanded', open); menuBtn.textContent = open ? 'Close' : 'Menu';
  document.body.style.overflow = open ? 'hidden' : '';
}
menuBtn.onclick = () => setMenu(!menu.classList.contains('is-open'));
menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('is-open')) setMenu(false); });

$$('.ph').forEach(mountPh);
const start = () => { measure(); document.body.classList.add('is-loaded'); };
(document.fonts?.ready || Promise.resolve()).then(start);
setTimeout(start, 1200);
addEventListener('load', measure);
document.fonts?.ready.then(measure);
