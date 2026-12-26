import { Analytics } from '@vercel/analytics/react'
import { useEffect, useState } from 'react'
import { readCookieConsentFromStorage } from '../lib/cookieConsent'
import { COOKIE_CONSENT_UPDATED_EVENT } from '../lib/legalEvents'

function analyticsAllowed() {
  return readCookieConsentFromStorage()?.categories.analytics === true
}

export function AnalyticsGate() {
  const [enabled, setEnabled] = useState(() => analyticsAllowed())

  useEffect(() => {
    const sync = () => setEnabled(analyticsAllowed())
    window.addEventListener(COOKIE_CONSENT_UPDATED_EVENT, sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener(COOKIE_CONSENT_UPDATED_EVENT, sync)
      window.removeEventListener('storage', sync)
    }
  }, [])

  if (!enabled) return null
  return <Analytics />
}
