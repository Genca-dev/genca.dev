import { AnalyticsGate } from './components/AnalyticsGate'
import { Contact } from './components/Contact'
import { CookieConsent } from './components/CookieConsent'
import { Footer } from './components/Footer'
import { PrivacyPolicy } from './components/PrivacyPolicy'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { NotFound } from './components/NotFound'
import { PageBackground } from './components/PageBackground'
import { Projects } from './components/Projects'
import { SectionDivider } from './components/SectionDivider'
import { Stack } from './components/Stack'
import { useLanguage } from './context/LanguageContext'
import { isHomePath } from './utils/routes'

export default function App() {
  const { t } = useLanguage()
  const home = isHomePath()

  return (
    <div className="relative isolate min-h-screen text-zinc-900 dark:text-zinc-100">
      <a href="#contenuto" className="skip-to-content">
        {t.skipToContent}
      </a>
      <PageBackground />
      <Navbar />
      <main id="contenuto" tabIndex={-1} className="relative pb-32 outline-none">
        {home ? (
          <>
            <Hero />
            <SectionDivider />
            <Projects />
            <SectionDivider />
            <Stack />
            <SectionDivider />
            <Contact />
          </>
        ) : (
          <NotFound />
        )}
      </main>
      <Footer />
      <CookieConsent />
      <PrivacyPolicy />
      <AnalyticsGate />
    </div>
  )
}
