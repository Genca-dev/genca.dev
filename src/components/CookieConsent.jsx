import { useEffect, useState } from 'react'
import {
  cookieConsentPresets,
  hasCookieConsentChoice,
  persistCookieConsent,
  readCookieConsentFromStorage,
} from '../lib/cookieConsent'
import { MOTION_DURATION_MS, motionTransitionStyle } from '../utils/motion'

export function CookieConsent() {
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
          aria-label="Preferenze cookie"
        >
          <CookieBanner
            visible={bannerVisible}
            onAcceptAll={() => saveAndClose(cookieConsentPresets.acceptAll)}
            onReject={() => saveAndClose(cookieConsentPresets.rejectOptional)}
            onCustomize={openCustomize}
          />
        </div>
      )}

      {modalOpen && (
        <CookieCustomizeModal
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

function CookieBanner({ visible, onAcceptAll, onReject, onCustomize }) {
  const motionClass = visible
    ? 'translate-y-0 opacity-100'
    : 'translate-y-8 opacity-0'

  return (
    <div
      className={`pointer-events-auto glass-card mx-auto flex max-w-5xl flex-col gap-4 rounded-2xl border border-zinc-200/80 p-5 shadow-lg transition-all motion-reduce:translate-y-0 motion-reduce:transition-none dark:border-zinc-700/80 sm:flex-row sm:items-center sm:justify-between ${motionClass}`}
      style={motionTransitionStyle(visible ? 80 : 0)}
    >
      <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        Usiamo cookie necessari e, con il tuo consenso, cookie analitici e di
        marketing per migliorare il sito. Puoi accettare, rifiutare o
        personalizzare le categorie opzionali.
      </p>
      <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:justify-end">
        <button
          type="button"
          onClick={onAcceptAll}
          className="rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white dark:bg-zinc-100 dark:text-zinc-900"
        >
          Accetta tutti
        </button>
        <button
          type="button"
          onClick={onReject}
          className="rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-800 dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-200"
        >
          Rifiuta non necessari
        </button>
        <button
          type="button"
          onClick={onCustomize}
          className="rounded-full border border-zinc-200 bg-white/80 px-4 py-2 text-sm font-medium text-zinc-700 dark:border-zinc-600 dark:bg-zinc-900/80 dark:text-zinc-300"
        >
          Personalizza cookie
        </button>
      </div>
    </div>
  )
}

function CookieCustomizeModal({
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
        aria-label="Chiudi"
      />
      <div className="glass-card relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-3xl p-6 shadow-2xl">
        <h2
          id="cookie-modal-title"
          className="text-lg font-semibold text-zinc-900 dark:text-zinc-50"
        >
          Personalizza cookie
        </h2>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          I cookie necessari sono sempre attivi. Scegli quali categorie opzionali
          abilitare.
        </p>
        <ul className="mt-6 space-y-4">
          <li className="flex items-center justify-between gap-4 rounded-xl border border-zinc-200/80 px-4 py-3 dark:border-zinc-700">
            <span className="text-sm text-zinc-700 dark:text-zinc-300">
              Necessari
              <span className="mt-0.5 block text-xs text-zinc-500">Sempre attivi</span>
            </span>
            <span className="text-xs font-medium text-zinc-500">Attivo</span>
          </li>
          <CookieToggle
            label="Analitici"
            description="Statistiche di utilizzo anonime"
            checked={analytics}
            onChange={onAnalyticsChange}
          />
          <CookieToggle
            label="Marketing"
            description="Personalizzazione e misurazione campagne"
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
            Salva preferenze
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-zinc-200 px-5 py-2.5 text-sm font-medium text-zinc-700 dark:border-zinc-600 dark:text-zinc-300"
          >
            Annulla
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