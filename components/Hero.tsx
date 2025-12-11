import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    
    // Add scroll listener
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="relative overflow-hidden bg-black pt-32 pb-20 lg:pt-48 lg:pb-32">
      {/* Background Gradients with Parallax */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl z-0 pointer-events-none">
        <div 
          className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[100px] transition-transform duration-100 ease-out will-change-transform"
          style={{ transform: `translateY(${scrollY * 0.2}px)` }}
        ></div>
        <div 
          className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-[100px] transition-transform duration-100 ease-out will-change-transform"
          style={{ transform: `translateY(${scrollY * 0.1}px)` }}
        ></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-block animate-fade-in-up">
           <span className="bg-zinc-900 text-zinc-300 border border-zinc-700 rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide uppercase mb-8 inline-block">
             Premium Domain Asset
           </span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight mb-8 cursor-default transition-all duration-500 hover:scale-105 hover:drop-shadow-[0_0_35px_rgba(168,85,247,0.5)]">
          MediaBot<span className="text-purple-500">.ai</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-zinc-400 max-w-3xl mx-auto mb-10 leading-relaxed">
          A Premium AI Domain for the Future of Media Automation.
          <span className="block mt-2 text-lg text-zinc-500">
            Secure the identity for the next generation of AI content tools.
          </span>
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="https://www.atom.com/name/MediaBot.ai" 
            target="_blank"
            rel="noreferrer"
            className="group relative px-8 py-4 bg-white text-black font-bold text-lg rounded-lg hover:bg-zinc-200 transition-all flex items-center shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_25px_rgba(255,255,255,0.3)]"
          >
            Buy This Domain on Atom
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            
            {/* Pulsing effect */}
            <span className="absolute -inset-1 rounded-lg bg-white opacity-20 group-hover:opacity-40 blur transition-opacity"></span>
          </a>
          
          <button 
             onClick={() => document.getElementById('demo-section')?.scrollIntoView({ behavior: 'smooth' })}
             className="px-8 py-4 text-zinc-400 font-medium hover:text-white transition-colors"
          >
            View Capabilities
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;