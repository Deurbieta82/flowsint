import { describe, it, expect } from 'vitest'
import {
  DEFAULT_LANGUAGE,
  SUPPORTED_LANGUAGES,
  isSupportedLanguage,
  normalizeLanguage
} from './language'

describe('normalizeLanguage', () => {
  it('keeps a bare supported language', () => {
    expect(normalizeLanguage('it')).toBe('it')
    expect(normalizeLanguage('en')).toBe('en')
  })

  it('strips the region subtag', () => {
    expect(normalizeLanguage('it-IT')).toBe('it')
    expect(normalizeLanguage('en-US')).toBe('en')
    expect(normalizeLanguage('en-GB')).toBe('en')
  })

  it('is case insensitive and trims whitespace', () => {
    expect(normalizeLanguage('IT-it')).toBe('it')
    expect(normalizeLanguage('  it-IT  ')).toBe('it')
  })

  it('accepts underscore separated tags', () => {
    expect(normalizeLanguage('it_IT')).toBe('it')
  })

  it('falls back to English for unsupported languages', () => {
    expect(normalizeLanguage('fr')).toBe('en')
    expect(normalizeLanguage('fr-FR')).toBe('en')
    expect(normalizeLanguage('de')).toBe('en')
    expect(normalizeLanguage('zh-Hans-CN')).toBe('en')
  })

  it('falls back to English for empty or nullish values', () => {
    expect(normalizeLanguage('')).toBe('en')
    expect(normalizeLanguage('   ')).toBe('en')
    expect(normalizeLanguage(null)).toBe('en')
    expect(normalizeLanguage(undefined)).toBe('en')
  })

  it('never returns a value outside the supported set', () => {
    const samples = ['it', 'en', 'fr', 'it-IT', '', 'xx-YY', 'italiano']
    for (const sample of samples) {
      expect(SUPPORTED_LANGUAGES).toContain(normalizeLanguage(sample))
    }
  })
})

describe('isSupportedLanguage', () => {
  it('accepts only exact supported codes', () => {
    expect(isSupportedLanguage('en')).toBe(true)
    expect(isSupportedLanguage('it')).toBe(true)
  })

  it('rejects regioned, unknown and non-string values', () => {
    expect(isSupportedLanguage('it-IT')).toBe(false)
    expect(isSupportedLanguage('fr')).toBe(false)
    expect(isSupportedLanguage(null)).toBe(false)
    expect(isSupportedLanguage(undefined)).toBe(false)
    expect(isSupportedLanguage(42)).toBe(false)
  })
})

describe('defaults', () => {
  it('uses English as the safe fallback', () => {
    expect(DEFAULT_LANGUAGE).toBe('en')
    expect(SUPPORTED_LANGUAGES).toEqual(['en', 'it'])
  })
})
