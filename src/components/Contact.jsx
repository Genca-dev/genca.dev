import { Check, Copy, Mail } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { Reveal } from './Reveal'
import { CONTACT_EMAIL, SOCIAL_LINKS } from '../data/contact'

async function copyText(text) {
  const field = document.createElement('textarea')
  field.value = text
  field.setAttribute('readonly', '')
  field.style.position = 'fixed'
  field.style.left = '-9999px'
  document.body.appendChild(field)
  field.select()
  const copiedWithFallback = document.execCommand('copy')
  document.body.removeChild(field)
  if (copiedWithFallback) return true

  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    return false
  }
  return false
}

function GitHubIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.395-.135-.345-.72-1.395-1.23-1.665-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  )
}

export function Contact() {
  const { t } = useLanguage()
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return undefined
    const timer = window.setTimeout(() => setCopied(false), 2000)
    return () => window.clearTimeout(timer)
  }, [copied])

  const copyEmail = async () => {
    const ok = await copyText(CONTACT_EMAIL)
    setCopied(ok)
  }

  return (
    <section id="contatti" className="scroll-mt-28 px-6 py-20">
      <Reveal className="mx-auto max-w-5xl">
        <div className="surface-card rounded-3xl p-8 text-center md:p-12">
          <h2 className="text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white">
            {t.contact.title}
          </h2>
          <p className="mx-auto mt-3 max-w-md text-neutral-600 dark:text-neutral-400">
            {t.contact.subtitle}
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <div className="surface-muted inline-flex items-center gap-3 rounded-full px-5 py-3 text-sm font-medium text-zinc-900 transition hover:bg-white dark:text-zinc-100 dark:hover:bg-white/[0.08]">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="focus-ring inline-flex items-center gap-3 rounded-full"
              >
                <Mail className="h-4 w-4 text-neutral-500" />
                {CONTACT_EMAIL}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="focus-ring inline-flex min-h-8 shrink-0 items-center justify-center gap-1.5 rounded-full px-1.5 text-neutral-500 dark:text-neutral-400"
                aria-label={copied ? t.contact.emailCopied : t.contact.copyEmail}
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-600" />
                    <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                      {t.contact.copied}
                    </span>
                  </>
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>
            <p className="sr-only" aria-live="polite">
              {copied ? t.contact.copied : ''}
            </p>
          </div>
          <div className="mt-8 flex justify-center">
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              title={t.contact.github}
              aria-label={t.contact.github}
              className="focus-ring surface-muted inline-flex items-center gap-2.5 rounded-full px-5 py-3 text-sm font-medium text-zinc-900 transition hover:bg-white hover:text-zinc-950 dark:text-zinc-100 dark:hover:bg-white/[0.08] dark:hover:text-white"
            >
              <GitHubIcon className="h-4 w-4 text-neutral-500 dark:text-neutral-400" />
              GitHub
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  )
}