import { initializeApp } from 'firebase/app'
import { addDoc, collection, getFirestore, serverTimestamp } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

const isFirebaseConfigured = Object.values(firebaseConfig).every(
  (value) => typeof value === 'string' && value.trim() !== '',
)

const db = isFirebaseConfigured
  ? getFirestore(initializeApp(firebaseConfig))
  : null

const CONSENT_ID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i

/**
 * @param {unknown} payload
 * @returns {payload is {
 *   consentId: string
 *   categories: { necessary: true; analytics: boolean; marketing: boolean }
 *   policyVersion: string
 * }}
 */
export function isValidCookieConsentPayload(payload) {
  if (!payload || typeof payload !== 'object') return false

  const { consentId, categories, policyVersion } = payload
  if (typeof consentId !== 'string' || !CONSENT_ID_PATTERN.test(consentId)) {
    return false
  }
  if (typeof policyVersion !== 'string' || policyVersion.trim() === '') {
    return false
  }
  if (!categories || typeof categories !== 'object') return false

  return (
    categories.necessary === true &&
    typeof categories.analytics === 'boolean' &&
    typeof categories.marketing === 'boolean'
  )
}

/**
 * @param {{
 *   consentId: string
 *   categories: { necessary: true; analytics: boolean; marketing: boolean }
 *   policyVersion: string
 * }} payload
 */
export async function saveCookieConsentToDB(payload) {
  if (!db) return

  if (!isValidCookieConsentPayload(payload)) {
    console.error('[cookieConsent] Invalid consent payload, skip Firestore write')
    return
  }

  try {
    await addDoc(collection(db, 'cookieConsents'), {
      consentId: payload.consentId,
      categories: {
        necessary: true,
        analytics: payload.categories.analytics,
        marketing: payload.categories.marketing,
      },
      policyVersion: payload.policyVersion.trim(),
      timestamp: serverTimestamp(),
    })
  } catch (error) {
    console.error('[cookieConsent] Failed to save consent to Firestore:', error)
  }
}
