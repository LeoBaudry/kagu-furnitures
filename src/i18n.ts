// Langues du site : le français à la racine, l'anglais sous /en, le japonais sous /ja
export const langs = ['fr', 'en', 'ja'] as const;
export type Lang = (typeof langs)[number];

export const nomsLangues: Record<Lang, string> = { fr: 'FR', en: 'EN', ja: '日本語' };
export const locales: Record<Lang, string> = { fr: 'fr-FR', en: 'en-GB', ja: 'ja-JP' };

// Chemin d'une page dans une langue : lien('en', '/cadeaux') → '/en/cadeaux'
export const lien = (lang: Lang, p: string) => (lang === 'fr' ? p : `/${lang}${p === '/' ? '' : p}`);

// Langue et chemin « nu » d'une URL : '/ja/cadeaux/' → ['ja', '/cadeaux']
export const decouper = (pathname: string): [Lang, string] => {
  const parts = pathname.replace(/\/$/, '').split('/');
  const l = parts[1] as Lang;
  if (l === 'en' || l === 'ja') return [l, '/' + parts.slice(2).join('/')];
  return ['fr', pathname.replace(/\/$/, '') || '/'];
};

// Prix en euros selon la langue
export const prix = (lang: Lang, n: number) =>
  new Intl.NumberFormat(locales[lang], { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n);
