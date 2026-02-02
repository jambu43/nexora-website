import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeatureSection from "./components/FeatureSection";
import MarketplacePreview from "./components/MarketplacePreview";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900 selection:bg-brand-blue/20">
      <Navbar />
      <Hero />
      <FeatureSection />
      <MarketplacePreview />
      <CTASection />
      <Footer />
    </main>
  );
}
