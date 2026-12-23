import { Calendar, LayoutGrid, Palette, Server } from 'lucide-react'

const bentoGroups = [
  {
    id: 'frontend',
    title: 'Frontend',
    icon: LayoutGrid,
    items: ['React', 'HTML/CSS', 'JavaScript', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    title: 'Backend & DB',
    icon: Server,
    items: ['Node.js', 'Python', 'Firebase', 'Stripe', 'Gemini API'],
  },
  {
    id: 'design',
    title: 'Design & UI',
    icon: Palette,
    items: ['UI minimale', 'Design system', 'Prototipi', 'Glass / depth'],
  },
  {
    id: 'availability',
    title: 'Disponibilità',
    icon: Calendar,
    items: ['Progetti su misura', 'Remote · EU', 'Risposta entro 24h'],
  },
]

export function Stack() {
  return (
    <section id="stack" className="scroll-mt-28 px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Stack & Competenze
        </h2>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          Strumenti, stack e aree in cui lavoro — organizzati in blocchi chiari.
        </p>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {bentoGroups.map((group) => {
            const Icon = group.icon
            return (
              <li
                key={group.id}
                className="surface-card flex flex-col rounded-2xl p-5 transition hover:bg-zinc-50/80 dark:hover:bg-white/[0.04]"
              >
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200/80 bg-zinc-50 dark:border-white/10 dark:bg-white/[0.06]">
                    <Icon className="h-5 w-5 text-zinc-600 dark:text-zinc-300" />
                  </span>
                  <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">
                    {group.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((name) => (
                    <span key={name} className="surface-pill">
                      {name}
                    </span>
                  ))}
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}