export const locales = ['de', 'fr', 'it'] as const;
export type Locale = (typeof locales)[number];
export type L10n = Record<Locale, string>;
export const defaultLocale: Locale = 'de';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Prefix a root-relative path with the configured base. Use for ALL internal links. */
export function url(path = ''): string {
  return `${base}/${path.replace(/^\//, '')}`;
}

/** localizedPath('fr', 'about/') -> /votevis/fr/about/ */
export function localizedPath(locale: Locale, path = ''): string {
  return url(`${locale}/${path.replace(/^\//, '')}`);
}

export function isLocale(value: string | undefined): value is Locale {
  return locales.includes(value as Locale);
}

export const langPaths = () => locales.map((lang) => ({ params: { lang } }));

/** Picks the language from a value that is either shared or given per language. */
export function localize(value: string | L10n, locale: Locale): string {
  return typeof value === 'string' ? value : value[locale];
}

export function formatDate(date: Date, locale: Locale, precision?: 'month'): string {
  const day = precision === 'month' ? undefined : 'numeric';
  return new Intl.DateTimeFormat(`${locale}-CH`, { day, month: 'long', year: 'numeric', timeZone: 'UTC' }).format(date);
}

export function formatNumber(value: number, locale: Locale, options?: Intl.NumberFormatOptions): string {
  return new Intl.NumberFormat(`${locale}-CH`, options).format(value);
}
