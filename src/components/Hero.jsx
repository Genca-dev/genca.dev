import { ArrowDown, Code2, Layers, Mail, Sparkles } from 'lucide-react'

const heroTech = ['React', 'Node.js', 'Firebase', 'Stripe', 'Tailwind']

const focusItems = [
  { icon: Layers, label: 'Full-stack', detail: 'Web app & SaaS' },
  { icon: Code2, label: 'Prodotto', detail: 'Concept → deploy' },
  { icon: Sparkles, label: 'UX pulita', detail: 'Apple / minimal' },
]

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-[92vh] flex-col items-center justify-center px-6 pt-28 pb-16 text-center">
      <p className="mb-4 text-sm font-medium tracking-wide text-zinc-500 uppercase dark:text-zinc-400">
        Web Developer & Digital Builder
      </p>
      <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-zinc-900 sm:text-5xl md:text-6xl dark:text-zinc-50">
        Costruisco esperienze digitali che funzionano.
      </h1>
      <p className="mt-6 max-w-xl text-lg text-zinc-600 dark:text-zinc-400">
        Web app, prototipi SaaS ed e-commerce moderni — dal concept al deploy.
      </p>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
        <a
          href="#progetti"
          className="inline-flex items-center gap-2 rounded-full bg-zinc-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
        >
          Vedi progetti
          <ArrowDown className="h-4 w-4" />
        </a>
        <a
          href="#contatti"
          className="surface-muted inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-zinc-900 backdrop-blur transition hover:bg-white dark:text-zinc-100 dark:hover:bg-white/[0.08]"
        >
          <Mail className="h-4 w-4" />
          Contattami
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
          {focusItems.map(({ icon: Icon, label, detail }) => (
            <div
              key={label}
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
          ))}
        </div>
      </div>
    </section>
  )
}