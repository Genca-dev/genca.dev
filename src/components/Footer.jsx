export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-zinc-200/80 px-6 pt-8 pb-24 dark:border-white/10">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 text-sm text-neutral-500 sm:flex-row dark:text-neutral-500">
        <span>
          © {year}{' '}
          <span className="font-medium text-neutral-700 dark:text-neutral-300">
            genca.dev
          </span>
        </span>
        <span>Web Developer & Digital Builder</span>
      </div>
    </footer>
  )
}