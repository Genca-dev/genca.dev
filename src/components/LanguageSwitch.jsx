import { useLanguage } from '../context/LanguageContext'

export function LanguageSwitch({ dock = false, tabIndex = 0 }) {
  const { lang, setLang, t } = useLanguage()

  return (
    <div
      role="group"
      aria-label={t.nav.language}
      className={`flex h-10 shrink-0 items-center border px-1 text-[11px] font-semibold tracking-wide ${
        dock
          ? 'rounded-full border-zinc-200/80 bg-white/50 dark:border-white/15 dark:bg-white/5'
          : 'rounded-xl border-zinc-200/80 bg-white/60 dark:border-zinc-600 dark:bg-zinc-800/60'
      }`}
    >
      <LanguageOption
        code="it"
        label="IT"
        active={lang === 'it'}
        ariaLabel={t.nav.italian}
        tabIndex={tabIndex}
        onSelect={setLang}
      />
      <span className="px-0.5 text-zinc-300 dark:text-zinc-600" aria-hidden>
        |
      </span>
      <LanguageOption
        code="en"
        label="EN"
        active={lang === 'en'}
        ariaLabel={t.nav.english}
        tabIndex={tabIndex}
        onSelect={setLang}
      />
    </div>
  )
}

function LanguageOption({ code, label, active, ariaLabel, tabIndex, onSelect }) {
  return (
    <button
      type="button"
      tabIndex={tabIndex}
      aria-pressed={active}
      aria-label={ariaLabel}
      onClick={() => onSelect(code)}
      className={`focus-ring min-h-8 min-w-8 rounded-full px-1.5 transition-colors ${
        active
          ? 'text-zinc-900 dark:text-zinc-50'
          : 'text-zinc-400 hover:text-zinc-700 dark:text-zinc-500 dark:hover:text-zinc-200'
      }`}
    >
      {label}
    </button>
  )
}
