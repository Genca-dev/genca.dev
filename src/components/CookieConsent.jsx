import { useEffect, useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import {
  cookieConsentPresets,
  hasCookieConsentChoice,
  persistCookieConsent,
  readCookieConsentFromStorage,
} from '../lib/cookieConsent'
import {
  OPEN_COOKIE_PREFERENCES_EVENT,
  openPrivacyPolicy,
} from '../lib/legalEvents'
import { MOTION_DURATION_MS, motionTransitionStyle } from '../utils/motion'

export function CookieConsent() {
  const { t } = useLanguage()
  const [bannerOpen, setBannerOpen] = useState(false)
  const [bannerVisible, setBannerVisible] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [analytics, setAnalytics] = useState(false)
  const [marketing, setMarketing] = useState(false)

  useEffect(() => {
    if (!hasCookieConsentChoice()) {
      setBannerOpen(true)
      return
    }
    const stored = readCookieConsentFromStorage()
    if (stored) {
      setAnalytics(stored.categories.analytics)
      setMarketing(stored.categories.marketing)
    }
  }, [])

  useEffect(() => {
    const onOpenPreferences = () => {
      const stored = readCookieConsentFromStorage()
      if (stored) {
        setAnalytics(stored.categories.analytics)
        setMarketing(stored.categories.marketing)
      }
      setBannerOpen(false)
      setModalOpen(true)
    }

    window.addEventListener(OPEN_COOKIE_PREFERENCES_EVENT, onOpenPreferences)
    return () =>
      window.removeEventListener(OPEN_COOKIE_PREFERENCES_EVENT, onOpenPreferences)
  }, [])

  useEffect(() => {
    if (!bannerOpen) {
      setBannerVisible(false)
      return
    }
    setBannerVisible(false)
    const frame = requestAnimationFrame(() => {
      requestAnimationFrame(() => setBannerVisible(true))
    })
    return () => cancelAnimationFrame(frame)
  }, [bannerOpen])

  const closeUi = () => {
    setBannerVisible(false)
    setModalOpen(false)
    window.setTimeout(() => setBannerOpen(false), MOTION_DURATION_MS)
  }

  const saveAndClose = (prefs) => {
    persistCookieConsent(prefs)
    setAnalytics(prefs.analytics)
    setMarketing(prefs.marketing)
    closeUi()
  }

  const openCustomize = () => {
    const stored = readCookieConsentFromStorage()
    if (stored) {
      setAnalytics(stored.categories.analytics)
      setMarketing(stored.categories.marketing)
    }
    setBannerVisible(false)
    window.setTimeout(() => {
      setBannerOpen(false)
      setModalOpen(true)
    }, MOTION_DURATION_MS / 2)
  }

  if (!bannerOpen && !modalOpen) return null

  return (
    <>
      {bannerOpen && !modalOpen && (
        <div
          className="pointer-events-none fixed inset-x-0 bottom-0 z-[60] p-4 sm:p-6"
          role="region"
          aria-label={t.cookies.region}
        >
          <CookieBanner
            t={t}
            visible={bannerVisible}
            onAcceptAll={() => saveAndClose(cookieConsentPresets.acceptAll)}
            onReject={() => saveAndClose(cookieConsentPresets.rejectOptional)}
            onCustomize={openCustomize}
          />
        </div>
      )}

      {modalOpen && (
        <CookieCustomizeModal
          t={t}
          analytics={analytics}
          marketing={marketing}
          onAnalyticsChange={setAnalytics}
          onMarketingChange={setMarketing}
          onSave={() => saveAndClose({ analytics, marketing })}
          onClose={() => {
            setModalOpen(false)
            if (!hasCookieConsentChoice()) setBannerOpen(true)
          }}
        />
      )}
    </>
  )
}

function CookieBanner({ t, visible, onAcceptAll, onReject, onCustomize }) {
  const motionClass = visible
    ? 'translate-y-0 opacity-100'
    : 'translate-y-8 opacity-0'

  return (
    <div
      className={`pointer-events-auto glass-card mx-auto flex max-w-5xl flex-col gap-4 rounded-2xl border border-zinc-200/80 p-5 shadow-lg transition-all motion-reduce:translate-y-0 motion-reduce:transition-none dark:border-zinc-700/80 sm:flex-row sm:items-center sm:justify-between ${motionClass}`}
      style={motionTransitionStyle(visible ? 80 : 0)}
    >
      <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        {t.cookies.banner}{' '}
        <button
          type="button"
          onClick={openPrivacyPolicy}
          className="focus-ring rounded-sm font-medium text-zinc-800 underline-offset-2 hover:underline dark:text-zinc-200"
        >
          {t.cookies.policy}
        </button>
      </p>
      <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:justify-end">
        <button
          type="button"
          onClick={onAcceptAll}
          className="focus-ring rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white dark:bg-zinc-100 dark:text-zinc-900"
        >
          {t.cookies.acceptAll}
        </button>
        <button
          type="button"
          onClick={onReject}
          className="focus-ring rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-800 dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-200"
        >
          {t.cookies.reject}
        </button>
        <button
          type="button"
          onClick={onCustomize}
          className="focus-ring rounded-full border border-zinc-200 bg-white/80 px-4 py-2 text-sm font-medium text-zinc-700 dark:border-zinc-600 dark:bg-zinc-900/80 dark:text-zinc-300"
        >
          {t.cookies.customize}
        </button>
      </div>
    </div>
  )
}

function CookieCustomizeModal({
  t,
  analytics,
  marketing,
  onAnalyticsChange,
  onMarketingChange,
  onSave,
  onClose,
}) {
  return (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center p-4 sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cookie-modal-title"
    >
      <button
        type="button"
        className="absolute inset-0 bg-zinc-900/40 backdrop-blur-sm dark:bg-black/60"
        onClick={onClose}
        aria-label={t.cookies.close}
      />
      <div className="glass-card relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-3xl p-6 shadow-2xl">
        <h2
          id="cookie-modal-title"
          className="text-lg font-semibold text-zinc-900 dark:text-zinc-50"
        >
          {t.cookies.modalTitle}
        </h2>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          {t.cookies.modalBody}
        </p>
        <ul className="mt-6 space-y-4">
          <li className="flex items-center justify-between gap-4 rounded-xl border border-zinc-200/80 px-4 py-3 dark:border-zinc-700">
            <span className="text-sm text-zinc-700 dark:text-zinc-300">
              {t.cookies.necessary}
              <span className="mt-0.5 block text-xs text-zinc-500">
              {t.cookies.necessaryDetail}
            </span>
            </span>
            <span className="text-xs font-medium text-zinc-500">{t.cookies.active}</span>
          </li>
          <CookieToggle
            label={t.cookies.analytics}
            description={t.cookies.analyticsDetail}
            checked={analytics}
            onChange={onAnalyticsChange}
          />
          <CookieToggle
            label={t.cookies.marketing}
            description={t.cookies.marketingDetail}
            checked={marketing}
            onChange={onMarketingChange}
          />
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={onSave}
            className="rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white dark:bg-zinc-100 dark:text-zinc-900"
          >
            {t.cookies.save}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-zinc-200 px-5 py-2.5 text-sm font-medium text-zinc-700 dark:border-zinc-600 dark:text-zinc-300"
          >
            {t.cookies.cancel}
          </button>
        </div>
      </div>
    </div>
  )
}

function CookieToggle({ label, description, checked, onChange }) {
  return (
    <li className="flex items-center justify-between gap-4 rounded-xl border border-zinc-200/80 px-4 py-3 dark:border-zinc-700">
      <span className="text-sm text-zinc-700 dark:text-zinc-300">
        {label}
        <span className="mt-0.5 block text-xs text-zinc-500">{description}</span>
      </span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${
          checked ? 'bg-zinc-900 dark:bg-zinc-100' : 'bg-zinc-300 dark:bg-zinc-600'
        }`}
      >
        <span
          className={`absolute top-0.5 left-0.5 h-6 w-6 rounded-full bg-white transition-transform dark:bg-zinc-900 ${
            checked ? 'translate-x-5 dark:bg-zinc-950' : ''
          }`}
        />
      </button>
    </li>
  )
}