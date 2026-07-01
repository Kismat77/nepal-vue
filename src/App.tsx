import './index.css'
import TopBar from './components/TopBar'
import Nav from './components/Nav'
import HeroSection from './components/HeroSection'
import JourneysSection from './components/JourneysSection'
import SeasonalSection from './components/SeasonalSection'
import BlogSection from './components/BlogSection'
import WhereByMonthSection from './components/WhereByMonthSection'
import SeasonComparisonSection from './components/SeasonComparisonSection'
import TripsSection from './components/TripsSection'
import InstagramSection from './components/InstagramSection'
import EssentialsSection from './components/EssentialsSection'
import NewsletterSection from './components/NewsletterSection'
import SiteFooter from './components/SiteFooter'

function App() {
  return (
    <>
      <header className="sticky top-0 z-50">
        <TopBar />
        <Nav />
      </header>
      <main>
        <HeroSection />
        <JourneysSection />
        <SeasonalSection />
        <BlogSection />
        <WhereByMonthSection />
        <SeasonComparisonSection />
        <TripsSection />
        <InstagramSection />
        <EssentialsSection />
        <NewsletterSection />
      </main>
      <SiteFooter />
    </>
  )
}

export default App
