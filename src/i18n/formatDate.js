const LOCALES = {
  en: 'en-GB',
  fr: 'fr-FR',
}

const resolveLocale = (language) => LOCALES[language] || LOCALES.en

/**
 * Format a year with the active locale.
 * Keeps every date on the site going through one formatter, so
 * French output stays French even when the value comes from data.
 */
export function formatYear(value, language = 'en') {
  const year = Number(value)
  if (!Number.isFinite(year)) return String(value)

  return new Intl.DateTimeFormat(resolveLocale(language), {
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(year, 0, 1)))
}

/**
 * Format a numeric score using the active locale's decimal separator.
 * English keeps `7.43`; French renders `7,43`.
 */
export function formatScore(value, language = 'en') {
  const raw = String(value)
  const score = Number(raw)
  if (!Number.isFinite(score)) return raw

  const decimals = raw.includes('.') ? raw.split('.')[1].length : 0

  return new Intl.NumberFormat(resolveLocale(language), {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(score)
}

export function formatDatePhrase(template, value, language = 'en') {
  return template.replace('{year}', formatYear(value, language))
}
