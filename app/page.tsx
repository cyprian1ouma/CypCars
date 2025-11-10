import TopNav from './components/TopNav/TopNav';
import Navbar from './components/Navbar/Navbar';
import HeroSection from './components/HeroSection/HeroSection';
import CarHire from './components/CarHire/CarHire';
import CarRentalFQ from './Components/CarRentalFQ/CarRentalFQ';
import Footer from './Components/Footer/Footer';

export default function Home() {
  return (
    <main>
      <TopNav />
      <Navbar />
      <HeroSection />
      <CarHire />
      <CarRentalFQ />
      <Footer />
      
    </main>
  )
}