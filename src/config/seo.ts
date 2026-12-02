export const CANONICAL_ORIGIN = 'https://webnocodecue.bastelar.com' as const;
export const ADSENSE_CLIENT = 'ca-pub-4319665628083464' as const;
export const AMAZON_AFFILIATE_TAG = 'bastelar-21' as const;

export const SUPPORTED_LANGS = ['es', 'en', 'ar', 'ary', 'ro', 'zh', 'fr'] as const;
export type SupportedLang = (typeof SUPPORTED_LANGS)[number];

export const DEFAULT_LANG: SupportedLang = 'es';
export const RTL_LANGS: ReadonlySet<SupportedLang> = new Set(['ar', 'ary']);

export interface LanguageOption {
  code: SupportedLang;
  label: string;
  nativeLabel: string;
  dir: 'ltr' | 'rtl';
}

export const LANGUAGE_OPTIONS: readonly LanguageOption[] = [
  {code: 'es', label: 'Español', nativeLabel: 'Español (ES)', dir: 'ltr'},
  {code: 'en', label: 'Inglés', nativeLabel: 'English (EN)', dir: 'ltr'},
  {code: 'ar', label: 'Árabe', nativeLabel: 'العربية (AR)', dir: 'rtl'},
  {code: 'ary', label: 'Darija / Marroquí', nativeLabel: 'Darija / Marroquí (الدارجة)', dir: 'rtl'},
  {code: 'ro', label: 'Rumano', nativeLabel: 'Română (RO)', dir: 'ltr'},
  {code: 'zh', label: 'Chino', nativeLabel: '中文 (ZH)', dir: 'ltr'},
  {code: 'fr', label: 'Francés', nativeLabel: 'Français (FR)', dir: 'ltr'},
];

export function isSupportedLang(value: string | null | undefined): value is SupportedLang {
  return Boolean(value && (SUPPORTED_LANGS as readonly string[]).includes(value));
}

export function getCanonicalUrl(lang: SupportedLang): string {
  return lang === DEFAULT_LANG ? `${CANONICAL_ORIGIN}/` : `${CANONICAL_ORIGIN}/?lang=${lang}`;
}

export function getLangDirection(lang: SupportedLang): 'ltr' | 'rtl' {
  return RTL_LANGS.has(lang) ? 'rtl' : 'ltr';
}

export function detectInitialLanguage(storedLang?: string | null): SupportedLang {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get('lang')?.toLowerCase();
    if (isSupportedLang(paramLang)) {
      return paramLang;
    }
  }

  if (isSupportedLang(storedLang)) {
    return storedLang;
  }

  if (typeof navigator !== 'undefined') {
    const browserLangs = navigator.languages?.length ? navigator.languages : [navigator.language];
    for (const raw of browserLangs) {
      if (!raw) continue;
      const normalized = raw.toLowerCase();
      if (normalized === 'ary' || normalized.startsWith('ary-') || normalized === 'ar-ma') {
        return 'ary';
      }
      const base = normalized.split('-')[0];
      if (isSupportedLang(base)) {
        return base;
      }
    }
  }

  return DEFAULT_LANG;
}

export interface SeoSyncPayload {
  title: string;
  description: string;
  courseName: string;
  howToName: string;
  steps: {name: string; text: string}[];
  faqs: {question: string; answer: string}[];
}

export function syncSeoHead(lang: SupportedLang, seo: SeoSyncPayload): void {
  if (typeof document === 'undefined') return;

  const dir = getLangDirection(lang);
  document.documentElement.lang = lang;
  document.documentElement.dir = dir;
  document.title = seo.title;

  const canonicalUrl = getCanonicalUrl(lang);

  const setMeta = (selector: string, attrName: 'name' | 'property', attrVal: string, content: string) => {
    let el = document.querySelector<HTMLMetaElement>(selector);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attrName, attrVal);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  setMeta('meta[name="description"]', 'name', 'description', seo.description);
  setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  setMeta('meta[property="og:title"]', 'property', 'og:title', seo.title);
  setMeta('meta[property="og:description"]', 'property', 'og:description', seo.description);
  setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', seo.title);
  setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', seo.description);

  let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.setAttribute('href', canonicalUrl);

  for (const code of SUPPORTED_LANGS) {
    let alt = document.querySelector<HTMLLinkElement>(`link[rel="alternate"][hreflang="${code}"]`);
    if (!alt) {
      alt = document.createElement('link');
      alt.setAttribute('rel', 'alternate');
      alt.setAttribute('hreflang', code);
      document.head.appendChild(alt);
    }
    alt.setAttribute('href', getCanonicalUrl(code));
  }

  let xDefault = document.querySelector<HTMLLinkElement>('link[rel="alternate"][hreflang="x-default"]');
  if (!xDefault) {
    xDefault = document.createElement('link');
    xDefault.setAttribute('rel', 'alternate');
    xDefault.setAttribute('hreflang', 'x-default');
    document.head.appendChild(xDefault);
  }
  xDefault.setAttribute('href', getCanonicalUrl(DEFAULT_LANG));

  const jsonLdScript = document.getElementById('webnocodecue-jsonld');
  const jsonLdPayload = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: 'WebNoCodeCue',
        url: canonicalUrl,
        applicationCategory: 'EducationalApplication',
        operatingSystem: 'All',
        inLanguage: lang,
        description: seo.description,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'EUR',
        },
      },
      {
        '@type': 'Course',
        name: seo.courseName,
        description: seo.description,
        inLanguage: lang,
        provider: {
          '@type': 'Organization',
          name: 'bastelar.com',
          url: getCanonicalUrl(DEFAULT_LANG),
        },
      },
      {
        '@type': 'HowTo',
        name: seo.howToName,
        inLanguage: lang,
        step: seo.steps.map((s, idx) => ({
          '@type': 'HowToStep',
          position: idx + 1,
          name: s.name,
          text: s.text,
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: seo.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };

  if (jsonLdScript) {
    jsonLdScript.textContent = JSON.stringify(jsonLdPayload);
  }
}
