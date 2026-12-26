import { X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { CONTACT_EMAIL } from '../data/contact'
import { formatMessage } from '../data/content'
import { COOKIE_POLICY_VERSION } from '../lib/cookieConsent'
import {
  OPEN_PRIVACY_POLICY_EVENT,
  openCookiePreferences,
} from '../lib/legalEvents'

export function PrivacyPolicy() {
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)
  const closeButtonRef = useRef(null)

  useEffect(() => {
    const onOpen = () => setOpen(true)
    window.addEventListener(OPEN_PRIVACY_POLICY_EVENT, onOpen)
    return () => window.removeEventListener(OPEN_PRIVACY_POLICY_EVENT, onOpen)
  }, [])

  useEffect(() => {
    if (!open) return undefined

    const onKey = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setOpen(false)
      }
    }

    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center p-4 sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-policy-title"
    >
      <button
        type="button"
        className="absolute inset-0 bg-zinc-900/40 backdrop-blur-sm dark:bg-black/60"
        onClick={() => setOpen(false)}
        aria-label={t.privacy.closePolicy}
      />
      <div className="glass-card relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="privacy-policy-title"
              className="text-lg font-semibold text-zinc-900 dark:text-zinc-50"
            >
              {t.privacy.title}
            </h2>
            <p className="mt-1 text-xs text-zinc-500">
              {formatMessage(t.privacy.version, { version: COOKIE_POLICY_VERSION })}
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={() => setOpen(false)}
            className="focus-ring flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-zinc-200 text-zinc-600 dark:border-zinc-600 dark:text-zinc-300"
            aria-label={t.privacy.close}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 space-y-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          <p>{t.privacy.intro}</p>
          <section>
            <h3 className="font-medium text-zinc-900 dark:text-zinc-100">
              {t.privacy.storageTitle}
            </h3>
            <p className="mt-1">{t.privacy.storageBody}</p>
          </section>
          <section>
            <h3 className="font-medium text-zinc-900 dark:text-zinc-100">
              {t.privacy.registryTitle}
            </h3>
            <p className="mt-1">{t.privacy.registryBody}</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              {t.privacy.registryItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="mt-2">{t.privacy.registryNote}</p>
          </section>
          <section>
            <h3 className="font-medium text-zinc-900 dark:text-zinc-100">
              {t.privacy.optionalTitle}
            </h3>
            <p className="mt-1">{t.privacy.optionalBody}</p>
          </section>
          <section>
            <h3 className="font-medium text-zinc-900 dark:text-zinc-100">
              {t.privacy.contactTitle}
            </h3>
            <p className="mt-1">
              {t.privacy.contactBody}{' '}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-medium text-zinc-900 underline-offset-2 hover:underline dark:text-zinc-100"
              >
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </section>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              setOpen(false)
              openCookiePreferences()
            }}
            className="focus-ring rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white dark:bg-zinc-100 dark:text-zinc-900"
          >
            {t.privacy.preferences}
          </button>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="focus-ring rounded-full border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-700 dark:border-zinc-600 dark:text-zinc-300"
          >
            {t.privacy.close}
          </button>
        </div>
      </div>
    </div>
  )
}
