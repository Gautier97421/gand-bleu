import Header from "./components/header"
import HeroSection from "./components/hero-section"
import ServicesSection from "./components/services-section"
import BoatsSection from "./components/boats-section"
import ReservationSection from "./components/reservation-section"
import Footer from "./components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <ServicesSection />
      <BoatsSection />
      <ReservationSection />
      <Footer />
    </main>
  )
}
