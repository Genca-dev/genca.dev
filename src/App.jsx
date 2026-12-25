import { Contact } from './components/Contact'
import { CookieConsent } from './components/CookieConsent'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { PageBackground } from './components/PageBackground'
import { Projects } from './components/Projects'
import { SectionDivider } from './components/SectionDivider'
import { Stack } from './components/Stack'

export default function App() {
  return (
    <div className="relative isolate min-h-screen text-zinc-900 dark:text-zinc-100">
      <PageBackground />
      <Navbar />
      <main className="relative pb-8">
        <Hero />
        <SectionDivider />
        <Projects />
        <SectionDivider />
        <Stack />
        <SectionDivider />
        <Contact />
      </main>
      <Footer />
      <CookieConsent />
    </div>
  )
}