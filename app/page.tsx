import TopNav from './Components/TopNav/TopNav';
import Navbar from './Components/Navbar/Navbar';
import HeroSection from './Components/HeroSection/HeroSection';
import CarHire from './Components/CarHire/CarHire';
import CarRentalFAQs from './Components/CarRentalFQ/CarRentalFQ';
import Footer from './Components/Footer/Footer';

export default function Home() {
  return (
    <main className="relative">
      <TopNav />
      <Navbar />
      <HeroSection />
      <CarHire />
      <CarRentalFAQs />
      <Footer />
    </main>
  );
}