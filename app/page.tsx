import PricingSection from '../PricingSection';
import FeatureBento from '../FeatureBento';

export default function Home() {
  return (
    <main className="flex-1">
      <header className="text-center py-24 px-4">
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-gray-900">
          AI Data <span className="text-orange-500">Automation</span>
        </h1>
        <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
          Enterprise-grade infrastructure at your fingertips. Built for speed, scaled for the future.
        </p>
      </header>
      
      <FeatureBento />
      <PricingSection />
    </main>
  );
}