import { gsap, ScrollTrigger, SplitText, lenis, reduce } from './smooth';
import { arrival } from './arrival';

const EASE = 'expo.out';

// Tickets : retournement au clic
document.querySelectorAll<HTMLElement>('.ticket').forEach((t) => {
  t.addEventListener('click', () => {
    t.classList.toggle('is-flipped');
    t.setAttribute('aria-pressed', String(t.classList.contains('is-flipped')));
  });
});

// Effet roll : chaque caractère existe en double, le second arrive par le bas
document.querySelectorAll<HTMLElement>('[data-roll]').forEach((el) => {
  const text = el.textContent!.trim();
  const layer = (cls: string) =>
    `<span class="${cls}">` + [...text].map((c, i) => `<span class="roll-c" style="--i:${i}">${c}</span>`).join('') + '</span>';
  el.setAttribute('aria-label', text);
  el.innerHTML = `<span class="roll" aria-hidden="true">${layer('roll-a')}${layer('roll-b')}</span>`;
});

// Fleur permanente : une copie dans chaque section, placée sous son contenu,
// recalée à chaque image pour paraître fixe à l'écran (elle ne passe plus sur les tickets et images)
const perma = document.querySelector<HTMLImageElement>('.fl-perma');
if (perma) {
  perma.style.visibility = 'hidden';
  if (!document.querySelector('.boutique, .cx-page, .noscroll')) {
    const hosts = [...document.querySelectorAll<HTMLElement>('main > *')].filter((el) => getComputedStyle(el).position !== 'static');
    const clones = hosts.map((h) => {
      const c = perma.cloneNode() as HTMLImageElement;
      c.className = 'fl-perma-c';
      Object.assign(c.style, { position: 'absolute', left: '0', top: '0', visibility: 'visible', pointerEvents: 'none', zIndex: '0', mixBlendMode: 'soft-light', opacity: '.8', maxWidth: 'none' });
      h.prepend(c);
      return c;
    });
    let box = perma.getBoundingClientRect();
    const measure = () => { box = perma.getBoundingClientRect(); clones.forEach((c) => (c.style.width = box.width + 'px')); };
    measure();
    perma.addEventListener('load', measure);
    window.addEventListener('resize', measure);
    gsap.ticker.add(() => {
      const vh = window.innerHeight;
      hosts.forEach((h, i) => {
        const r = h.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        const k = r.width / (h.offsetWidth || 1);
        clones[i].style.transform = `translate(${(box.left - r.left) / k}px, ${(box.top - r.top) / k}px)`;
      });
    });
  }
}

// Bouton « Haut de page » du footer
document.querySelector('.haut')?.addEventListener('click', () => {
  if (lenis) lenis.scrollTo(0, { duration: 1.6 }); else window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
});

// Ancres internes avec le défilement fluide
document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
  a.addEventListener('click', (e) => {
    if (!lenis) return;
    e.preventDefault();
    const id = a.getAttribute('href')!;
    lenis.scrollTo(id === '#' ? 0 : id, { duration: 1.4 });
  });
});

// Logo : disparaît en descendant, revient en remontant
const logo = document.querySelector<HTMLElement>('.logo');
let logoHidden = false;
export const showLogo = (show: boolean) => {
  if (!logo || show === !logoHidden) return;
  logoHidden = !show;
  gsap.to(logo, show
    ? { yPercent: 0, duration: 0.7, ease: 'expo.out', overwrite: true }
    : { yPercent: -120, duration: 0.5, ease: 'power3.in', overwrite: true });
};

// Logo blanc sur fond foncé, foncé sur fond clair : on lit le fond sous le logo
const header = document.querySelector<HTMLElement>('header');
export const logoTone = () => {
  if (!header) return;
  const r = header.getBoundingClientRect();
  for (const el of document.elementsFromPoint(r.left + r.width / 2, r.top + 30)) {
    if (header.contains(el) || el.classList.contains('panel-dim') || el.classList.contains('menu-veil')) continue;
    const m = getComputedStyle(el).backgroundColor.match(/[\d.]+/g);
    if (!m || (m[3] !== undefined && +m[3] < 0.5)) continue;
    const [R, G, B] = m.map(Number);
    header.classList.toggle('logo-dark', 0.2126 * R + 0.7152 * G + 0.0722 * B > 150);
    return;
  }
};
let toneQueued = false;
const queueTone = () => {
  if (toneQueued) return;
  toneQueued = true;
  requestAnimationFrame(() => { toneQueued = false; logoTone(); });
};
window.addEventListener('scroll', queueTone, { passive: true });
window.addEventListener('resize', queueTone);
logoTone();
ScrollTrigger.create({
  start: 0, end: 'max',
  onUpdate: (self) => showLogo(self.direction < 0 || self.scroll() < 80),
});

// Défilements horizontaux : la hauteur du bloc = la distance à parcourir
const hscrolls = gsap.utils.toArray<HTMLElement>('.hs').map((el) => {
  const track = el.querySelector<HTMLElement>('.hs-track')!;
  return { el, track, dist: () => Math.max(0, track.scrollWidth - window.innerWidth) };
});

// Panneaux : chacun reste collé quand son bas atteint le bas de l'écran,
// le suivant arrive par-dessous comme une carte
const panels = gsap.utils.toArray<HTMLElement>('.panel');
panels.forEach((p, i) => (p.style.zIndex = String(i + 1)));
const layout = () => {
  const vh = window.innerHeight;
  hscrolls.forEach((h) => (h.el.style.height = vh + h.dist() + 'px'));
  panels.forEach((p) => {
    p.style.top = Math.min(0, vh - p.offsetHeight) + 'px';
    p.style.transformOrigin = `50% ${Math.max(vh / 2, p.offsetHeight - vh / 2)}px`;
  });
};
layout();
ScrollTrigger.addEventListener('refreshInit', layout);

if (!reduce) {
  panels.forEach((p, i) => {
    const next = panels[i + 1];
    if (!next) return;
    const tl = gsap.timeline({
      scrollTrigger: { trigger: next, start: 'top bottom', end: 'top top', scrub: true },
    });
    // La section qui s'en va recule à peine et fonce, la suivante glisse par-dessus
    tl.to(p, { scale: 0.94, ease: 'none' }, 0);
    tl.to(p.querySelector(':scope > .panel-dim'), { opacity: 0.45, ease: 'none' }, 0);
  });

  // Fleurs de fond : parallaxe et légère rotation
  gsap.utils.toArray<HTMLElement>('.fl').forEach((el) => {
    const s = +(el.dataset.speed || 12);
    gsap.fromTo(el, { yPercent: -s, rotate: -s / 4 }, {
      yPercent: s, rotate: s / 4, ease: 'none',
      scrollTrigger: { trigger: el.closest('section, .panel') || el.parentElement!, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });

  // Défilements horizontaux
  hscrolls.forEach((h) => {
    gsap.to(h.track, {
      x: () => -h.dist(), ease: 'none',
      scrollTrigger: { trigger: h.el, start: 'top top', end: () => '+=' + h.dist(), scrub: 1, invalidateOnRefresh: true },
    });
  });
}

// Textes : masque de bas en haut, par lignes ou par lettres (les lettres montent
// dans le masque de leur ligne, elles ne se coupent jamais entre elles)
export const reveals = Promise.all([document.fonts.ready, arrival]).then(() => {
  document.documentElement.classList.remove('js-reveal');
  if (reduce) return;
  // Japonais : pas d'espaces entre les mots, on révèle chaque bloc entier par un masque
  if (document.documentElement.lang === 'ja') {
    document.querySelectorAll<HTMLElement>('[data-lines], [data-chars]').forEach((el) => {
      gsap.fromTo(el, { clipPath: 'inset(0% -5% 100% -5%)', y: 30 }, {
        clipPath: 'inset(0% -5% -15% -5%)', y: 0, duration: 1.2, ease: EASE, clearProps: 'clipPath',
        scrollTrigger: { trigger: el, start: 'top 90%' },
      });
    });
    ScrollTrigger.refresh();
    return;
  }
  document.querySelectorAll<HTMLElement>('[data-lines]').forEach((el) => {
    SplitText.create(el, {
      type: 'lines', mask: 'lines', linesClass: 'ln', autoSplit: true,
      onSplit: (self) => gsap.from(self.lines, {
        yPercent: 115, duration: 1.2, stagger: 0.08, ease: EASE,
        scrollTrigger: { trigger: el, start: 'top 90%' },
      }),
    });
  });
  document.querySelectorAll<HTMLElement>('[data-chars]').forEach((el) => {
    SplitText.create(el, {
      type: 'lines,words,chars', mask: 'lines', linesClass: 'ln', autoSplit: true,
      onSplit: (self) => gsap.from(self.chars, {
        yPercent: 125, duration: 1.1, stagger: 0.016, ease: EASE,
        scrollTrigger: { trigger: el, start: 'top 90%' },
      }),
    });
  });
  ScrollTrigger.refresh();
});
