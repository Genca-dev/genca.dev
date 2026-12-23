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

const app = initializeApp(firebaseConfig)
const db = getFirestore(app)

/**
 * @param {{
 *   consentId: string
 *   categories: { necessary: true; analytics: boolean; marketing: boolean }
 *   policyVersion: string
 * }} payload
 */
export async function saveCookieConsentToDB(payload) {
  try {
    await addDoc(collection(db, 'cookieConsents'), {
      consentId: payload.consentId,
      categories: payload.categories,
      policyVersion: payload.policyVersion,
      timestamp: serverTimestamp(),
    })
  } catch (error) {
    console.error('[cookieConsent] Failed to save consent to Firestore:', error)
  }
}