import { useLanguage } from '../context/LanguageContext'
import { Reveal } from './Reveal'

export function NotFound() {
  const { t } = useLanguage()

  return (
    <section className="relative flex min-h-[78vh] flex-col items-center justify-center px-6 pt-28 pb-16 text-center">
      <Reveal className="flex w-full max-w-xl flex-col items-center">
        <p className="text-sm font-medium tracking-wide text-zinc-500 uppercase dark:text-zinc-400">
          404
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-zinc-900 sm:text-5xl dark:text-zinc-50">
          {t.notFound.title}
        </h1>
        <p className="mt-4 max-w-md text-balance text-lg text-zinc-600 dark:text-zinc-400">
          {t.notFound.body}
        </p>
        <a
          href="/"
          className="focus-ring mt-10 inline-flex items-center gap-2 rounded-full bg-zinc-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
        >
          {t.notFound.home}
        </a>
      </Reveal>
    </section>
  )
}
