import PricingSection from '../PricingSection';
import FeatureBento from '../FeatureBento';

export default function Home() {
  return (
    <main className="flex-1 pb-20 bg-gray-50">
      {/* Header with Gradient Text */}
      <header className="text-center py-20 px-4">
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-gray-900 drop-shadow-sm">
          AI Data <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-600">Automation</span>
        </h1>
        <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
          Enterprise-grade infrastructure at your fingertips. Built for speed, scaled for the future.
        </p>
      </header>

      {/* NEW FUN INFO SECTION (Attractive & Glowing) */}
      <section className="max-w-5xl mx-auto px-4 mb-16">
        <div className="bg-gradient-to-br from-gray-900 to-black rounded-3xl p-8 text-white shadow-[0_0_30px_rgba(249,115,22,0.3)] transform transition duration-500 hover:scale-[1.02]">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <span className="text-orange-500 animate-pulse">⚡</span> System Insights
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            <div className="p-5 bg-white/5 rounded-xl border border-white/10 backdrop-blur-sm hover:bg-white/10 transition">
              <p className="text-orange-500 text-4xl font-black mb-2">99.9%</p>
              <p className="text-sm text-gray-300">Guaranteed uptime with our advanced predictive caching models.</p>
            </div>
            <div className="p-5 bg-white/5 rounded-xl border border-white/10 backdrop-blur-sm hover:bg-white/10 transition">
              <p className="text-orange-500 text-4xl font-black mb-2">10x</p>
              <p className="text-sm text-gray-300">Faster data processing pipelines using Neural Network routing.</p>
            </div>
            <div className="p-5 bg-white/5 rounded-xl border border-white/10 backdrop-blur-sm hover:bg-white/10 transition">
              <p className="text-orange-500 text-4xl font-black mb-2">24/7</p>
              <p className="text-sm text-gray-300">Automated self-healing schema maintenance. Zero manual effort.</p>
            </div>
          </div>
        </div>
      </section>
      
      <FeatureBento />
      <PricingSection />
    </main>
  );
}