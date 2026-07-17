export type Locale = 'en' | 'ko';

const SUPPORTED_LOCALES: readonly Locale[] = ['en', 'ko'] as const;
export const DEFAULT_LOCALE: Locale = 'en';

export function isValidLocale(locale: string): locale is Locale {
    return (SUPPORTED_LOCALES as readonly string[]).includes(locale);
}
