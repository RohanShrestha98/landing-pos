import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import TrustBar from '@/components/sections/TrustBar';
import Features from '@/components/sections/Features';
import HowItWorks from '@/components/sections/HowItWorks';
import Solutions from '@/components/sections/Solutions';
import Pricing from '@/components/sections/Pricing';
import ScreenshotCarousel from '@/components/sections/ScreenshotCarousel';
import Testimonials from '@/components/sections/Testimonials';
import WhyChooseUs from '@/components/sections/WhyChooseUs';
import About from '@/components/sections/About';
import Faq from '@/components/sections/Faq';
import FinalCta from '@/components/sections/FinalCta';
import VendorCta from '@/components/sections/VendorCta';
import StoreOwners from '@/components/sections/StoreOwners';

export default function App() {
  return (
    <div className="min-h-screen overflow-x-clip bg-canvas">
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <Features />
        <HowItWorks />
        <ScreenshotCarousel />
        <Solutions />
        <Pricing />
        <VendorCta />
        <Testimonials />
        <WhyChooseUs />
        <About />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
