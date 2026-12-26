import { useLanguage } from '../context/LanguageContext'
import { SOCIAL_LINKS } from '../data/contact'
import { openCookiePreferences, openPrivacyPolicy } from '../lib/legalEvents'

export function Footer() {
  const { t } = useLanguage()
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-zinc-200/80 px-6 pt-8 pb-40 dark:border-white/10">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 text-sm text-neutral-500 sm:flex-row dark:text-neutral-500">
        <span>
          © {year}{' '}
          <span className="font-medium text-neutral-700 dark:text-neutral-300">
            Gabriel Genca
          </span>
        </span>
        <nav
          aria-label={t.footer.nav}
          className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2"
        >
          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring rounded-sm transition hover:text-neutral-800 dark:hover:text-neutral-200"
          >
            GitHub
          </a>
          <a
            href="/#contatti"
            className="focus-ring rounded-sm transition hover:text-neutral-800 dark:hover:text-neutral-200"
          >
            {t.footer.contact}
          </a>
          <button
            type="button"
            onClick={openPrivacyPolicy}
            className="focus-ring rounded-sm transition hover:text-neutral-800 dark:hover:text-neutral-200"
          >
            {t.footer.privacy}
          </button>
          <button
            type="button"
            onClick={openCookiePreferences}
            className="focus-ring rounded-sm transition hover:text-neutral-800 dark:hover:text-neutral-200"
          >
            {t.footer.cookie}
          </button>
        </nav>
      </div>
    </footer>
  )
}
