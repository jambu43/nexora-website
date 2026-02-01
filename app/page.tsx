import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeatureSection from "./components/FeatureSection";
import MarketplacePreview from "./components/MarketplacePreview";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50/80 text-gray-900 selection:bg-brand-blue/30">
      <Navbar />
      <Hero />
      <FeatureSection />
      <MarketplacePreview />

      {/* CTA Section */}
      <section className="py-28 relative overflow-hidden bg-linear-to-b from-slate-100 via-white to-slate-100">
        <div className="absolute inset-0 bg-linear-to-br from-brand-blue/5 via-transparent to-brand-purple/5" aria-hidden />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-brand-blue/10 rounded-full blur-[120px]" aria-hidden />
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 text-gray-900 tracking-tight">
            Prêt à lancer votre <span className="text-gradient">Business</span> ?
          </h2>
          <p className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed">
            Rejoignez des milliers d&apos;entrepreneurs et de créateurs qui changent la donne avec Nexora.
            Inscription gratuite.
          </p>
          <button
            type="button"
            className="px-10 py-4 rounded-full bg-brand-blue text-white font-bold text-lg hover:bg-blue-600 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-xl shadow-blue-500/30"
          >
            Commencer maintenant
          </button>
        </div>
      </section>

      <Footer />
    </main>
  );
}
