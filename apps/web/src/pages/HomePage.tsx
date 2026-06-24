import DiscoverSection from '../components/landing/DiscoverSection'
import HeroSection from '../components/landing/HeroSection'
import RankingsSection from '../components/landing/RankingsSection'
import CompareRoiSection from '../components/landing/CompareRoiSection'
import CareerPathsSection from '../components/landing/CareerPathsSection'
import TheLiftSection from '../components/landing/TheLiftSection'
import Navbar from '../components/landing/Navbar'
import FAQSection from '../components/landing/FAQSection'
import Footer from '../components/landing/Footer'

function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-slate-950">
      <Navbar />
      <HeroSection />
      <DiscoverSection />
      <RankingsSection />
      <CompareRoiSection/>
      <CareerPathsSection/>
      <TheLiftSection/>
      <FAQSection/>
      <Footer/>
    </main>
  )
}

export default HomePage
