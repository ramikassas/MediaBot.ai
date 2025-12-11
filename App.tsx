import React from 'react';
import Hero from './components/Hero';
import BrandStory from './components/BrandStory';
import DemoSection from './components/DemoSection';
import UseCases from './components/UseCases';
import Footer from './components/Footer';
import WorkflowViz from './components/WorkflowViz';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-purple-500 selection:text-white">
      <Hero />
      <BrandStory />
      <WorkflowViz />
      <DemoSection />
      <UseCases />
      
      {/* Final Call to Action */}
      <section className="py-24 border-t border-zinc-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-purple-900/5 z-0"></div>
        <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Secure MediaBot.ai Today
          </h2>
          <p className="text-zinc-400 mb-10 text-lg">
            Domains of this caliber are rare assets. Once it's gone, it's gone.
            Available exclusively on Atom's Premium Marketplace.
          </p>
          <a
            href="https://www.atom.com/name/MediaBot.ai"
            target="_blank"
            rel="noreferrer"
            className="inline-block w-full sm:w-auto px-12 py-4 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-lg transition-colors text-lg shadow-lg shadow-purple-900/20"
          >
            Buy Now on Atom
          </a>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default App;