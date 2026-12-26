import { isValidCookieConsentPayload, saveCookieConsentToDB } from './firebase'
import { COOKIE_CONSENT_UPDATED_EVENT } from './legalEvents'

export const COOKIE_CONSENT_STORAGE_KEY = 'genca-cookie-consent'
export const COOKIE_CONSENT_ID_KEY = 'genca-cookie-consent-id'
export const COOKIE_POLICY_VERSION = '1.0'

/** @returns {string} */
export function getOrCreateConsentId() {
  let consentId = localStorage.getItem(COOKIE_CONSENT_ID_KEY)
  if (!consentId) {
    consentId = crypto.randomUUID()
    localStorage.setItem(COOKIE_CONSENT_ID_KEY, consentId)
  }
  return consentId
}

/** @returns {{ categories: { necessary: true, analytics: boolean, marketing: boolean }, policyVersion: string } | null} */
export function readCookieConsentFromStorage() {
  try {
    const raw = localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (!parsed?.categories) return null
    return {
      categories: {
        necessary: true,
        analytics: !!parsed.categories.analytics,
        marketing: !!parsed.categories.marketing,
      },
      policyVersion: parsed.policyVersion || COOKIE_POLICY_VERSION,
    }
  } catch {
    return null
  }
}

export function hasCookieConsentChoice() {
  return readCookieConsentFromStorage() !== null
}

/**
 * Salva in localStorage (sync) e registra su Firestore in background (non bloccante).
 * @param {{ analytics: boolean, marketing: boolean }} prefs
 */
export function persistCookieConsent(prefs) {
  const categories = {
    necessary: true,
    analytics: !!prefs.analytics,
    marketing: !!prefs.marketing,
  }

  localStorage.setItem(
    COOKIE_CONSENT_STORAGE_KEY,
    JSON.stringify({
      categories,
      policyVersion: COOKIE_POLICY_VERSION,
      updatedAt: new Date().toISOString(),
    }),
  )

  const consentId = getOrCreateConsentId()
  const payload = {
    consentId,
    categories,
    policyVersion: COOKIE_POLICY_VERSION,
  }

  window.dispatchEvent(new Event(COOKIE_CONSENT_UPDATED_EVENT))

  if (!isValidCookieConsentPayload(payload)) {
    console.error('[cookieConsent] Invalid consent payload, skip Firestore write')
    return
  }

  void saveCookieConsentToDB(payload)
}

export const cookieConsentPresets = {
  acceptAll: { analytics: true, marketing: true },
  rejectOptional: { analytics: false, marketing: false },
}