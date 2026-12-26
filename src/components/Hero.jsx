import { ArrowDown, Code2, Layers, Mail, Sparkles } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { Reveal } from './Reveal'

const heroTech = ['React', 'Node.js', 'Firebase', 'Stripe', 'Tailwind']

const focusIcons = {
  fullstack: Layers,
  product: Code2,
  ux: Sparkles,
}

export function Hero() {
  const { t } = useLanguage()

  return (
    <section id="top" className="relative flex min-h-[92vh] flex-col items-center justify-center px-6 pt-28 pb-16 text-center">
      <Reveal className="flex w-full flex-col items-center">
      <p className="mb-4 text-sm font-medium tracking-wide text-zinc-500 uppercase dark:text-zinc-400">
        {t.hero.eyebrow}
      </p>
      <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-zinc-900 sm:text-5xl md:text-6xl dark:text-zinc-50">
        {t.hero.title}
      </h1>
      <p className="mt-6 max-w-xl text-balance text-lg text-zinc-600 dark:text-zinc-400">
        {t.hero.subtitle}
      </p>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
        <a
          href="#progetti"
          className="focus-ring inline-flex items-center gap-2 rounded-full bg-zinc-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
        >
          {t.hero.viewProjects}
          <ArrowDown className="h-4 w-4" />
        </a>
        <a
          href="#contatti"
          className="focus-ring surface-muted inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-zinc-900 backdrop-blur transition hover:bg-white dark:text-zinc-100 dark:hover:bg-white/[0.08]"
        >
          <Mail className="h-4 w-4" />
          {t.hero.contact}
        </a>
      </div>

      <div className="mt-14 flex w-full max-w-2xl flex-col items-center gap-5">
        <div className="flex flex-wrap justify-center gap-2">
          {heroTech.map((tech) => (
            <span key={tech} className="surface-pill">
              {tech}
            </span>
          ))}
        </div>
        <div className="surface-card grid w-full grid-cols-1 gap-3 rounded-2xl p-4 text-left sm:grid-cols-3">
          {t.hero.focus.map(({ id, label, detail }) => {
            const Icon = focusIcons[id]
            return (
              <div
                key={id}
                className="surface-muted flex items-start gap-3 rounded-xl p-3"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200/80 bg-white dark:border-white/10 dark:bg-white/[0.04]">
                  <Icon
                    className="h-4 w-4 text-zinc-600 dark:text-zinc-300"
                    aria-hidden
                  />
                </span>
                <span>
                  <span className="block text-sm font-medium text-zinc-900 dark:text-zinc-100">
                    {label}
                  </span>
                  <span className="mt-0.5 block text-xs text-zinc-500 dark:text-zinc-400">
                    {detail}
                  </span>
                </span>
              </div>
            )
          })}
        </div>
      </div>
      </Reveal>
    </section>
  )
}
