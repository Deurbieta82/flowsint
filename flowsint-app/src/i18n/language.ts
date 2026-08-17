/**
 * Pure, framework-agnostic language helpers.
 *
 * This module must stay free of side effects at import time so it can be unit
 * tested under the existing Vitest `node` environment (no DOM, no localStorage).
 * Every browser API access is therefore guarded and confined to a function body.
 */

export const SUPPORTED_LANGUAGES = ['en', 'it'] as const

export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number]

/** English is the safe fallback for any unknown or unsupported value. */
export const DEFAULT_LANGUAGE: SupportedLanguage = 'en'

/** localStorage key holding the user's explicit language choice. */
export const LANGUAGE_STORAGE_KEY = 'flowsint-language'

/**
 * Narrows an arbitrary value to a supported language.
 * Region subtags are dropped: `it-IT` -> `it`, `en-GB` -> `en`.
 * Anything unrecognised falls back to {@link DEFAULT_LANGUAGE}.
 */
export function normalizeLanguage(value: string | null | undefined): SupportedLanguage {
  if (typeof value !== 'string') return DEFAULT_LANGUAGE

  const base = value.trim().toLowerCase().split(/[-_]/)[0]

  return (SUPPORTED_LANGUAGES as readonly string[]).includes(base)
    ? (base as SupportedLanguage)
    : DEFAULT_LANGUAGE
}

/** True when the value is one of the supported languages. */
export function isSupportedLanguage(value: unknown): value is SupportedLanguage {
  return typeof value === 'string' && (SUPPORTED_LANGUAGES as readonly string[]).includes(value)
}

/** Reads a previously stored choice, or `null` when absent/invalid/unavailable. */
export function readStoredLanguage(): SupportedLanguage | null {
  if (typeof window === 'undefined') return null

  try {
    const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY)
    return isSupportedLanguage(stored) ? stored : null
  } catch {
    // Private browsing mode or blocked storage: fall through to detection.
    return null
  }
}

/** Persists the user's choice. Failures are non-fatal. */
export function storeLanguage(language: SupportedLanguage): void {
  if (typeof window === 'undefined') return

  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language)
  } catch {
    // Ignore: persistence is a convenience, not a requirement.
  }
}

/**
 * Resolution order:
 *   1. explicit choice previously stored by the user
 *   2. `navigator.language`
 *   3. {@link DEFAULT_LANGUAGE}
 */
export function detectInitialLanguage(): SupportedLanguage {
  const stored = readStoredLanguage()
  if (stored) return stored

  if (typeof navigator === 'undefined') return DEFAULT_LANGUAGE

  return normalizeLanguage(navigator.language)
}

/** Keeps `<html lang>` in sync with the active language. */
export function applyDocumentLanguage(language: SupportedLanguage): void {
  if (typeof document === 'undefined') return

  document.documentElement.lang = language
}
