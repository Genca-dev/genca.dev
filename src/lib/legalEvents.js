export const OPEN_COOKIE_PREFERENCES_EVENT = 'genca:open-cookie-preferences'
export const OPEN_PRIVACY_POLICY_EVENT = 'genca:open-privacy-policy'
export const COOKIE_CONSENT_UPDATED_EVENT = 'genca:cookie-consent-updated'

export function openCookiePreferences() {
  window.dispatchEvent(new Event(OPEN_COOKIE_PREFERENCES_EVENT))
}

export function openPrivacyPolicy() {
  window.dispatchEvent(new Event(OPEN_PRIVACY_POLICY_EVENT))
}
