import React from 'react';
import { Database, BrainCircuit, Globe, ArrowRight, Layers, Zap } from 'lucide-react';

const WorkflowViz: React.FC = () => {
  return (
    <section className="py-20 bg-black border-b border-zinc-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white mb-4">The Automated Media Pipeline</h2>
          <p className="text-zinc-400">Visualizing the MediaBot.ai architecture concept.</p>
        </div>

        <div className="relative">
          {/* Connecting Line */}
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-purple-500/30 to-transparent -translate-y-1/2 hidden md:block"></div>

          <div className="grid md:grid-cols-3 gap-8 relative z-10">
            {/* Step 1 */}
            <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-2xl relative group hover:border-purple-500/40 transition-colors">
              <div className="absolute top-1/2 -right-4 w-8 h-8 bg-zinc-950 border border-zinc-800 rounded-full flex items-center justify-center z-20 text-zinc-500 hidden md:flex">
                <ArrowRight className="w-4 h-4" />
              </div>
              <div className="w-16 h-16 bg-blue-900/20 rounded-xl flex items-center justify-center mb-6 text-blue-400 mx-auto md:mx-0">
                <Database className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2 text-center md:text-left">1. Ingest</h3>
              <p className="text-zinc-500 text-sm text-center md:text-left">
                Aggregates data from social streams, news feeds, and raw asset libraries automatically.
              </p>
            </div>

            {/* Step 2 (Hero) */}
            <div className="bg-zinc-950 border border-purple-500/30 p-8 rounded-2xl relative shadow-[0_0_50px_rgba(168,85,247,0.1)] scale-105 transform">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-indigo-500"></div>
              <div className="absolute top-1/2 -right-4 w-8 h-8 bg-zinc-950 border border-zinc-800 rounded-full flex items-center justify-center z-20 text-zinc-500 hidden md:flex">
                <ArrowRight className="w-4 h-4" />
              </div>
              <div className="w-16 h-16 bg-purple-900/20 rounded-xl flex items-center justify-center mb-6 text-purple-400 mx-auto animate-pulse">
                <BrainCircuit className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2 text-center">2. MediaBot Core</h3>
              <p className="text-zinc-400 text-sm text-center">
                Processing logic (LLMs & Diffusion Models) generates scripts, images, videos, and voiceovers.
              </p>
              <div className="mt-6 flex justify-center space-x-2">
                 <span className="px-2 py-1 bg-zinc-900 rounded text-xs text-zinc-500 border border-zinc-800">Generate</span>
                 <span className="px-2 py-1 bg-zinc-900 rounded text-xs text-zinc-500 border border-zinc-800">Edit</span>
                 <span className="px-2 py-1 bg-zinc-900 rounded text-xs text-zinc-500 border border-zinc-800">Optimize</span>
              </div>
            </div>

            {/* Step 3 */}
            <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-2xl relative group hover:border-purple-500/40 transition-colors">
              <div className="w-16 h-16 bg-green-900/20 rounded-xl flex items-center justify-center mb-6 text-green-400 mx-auto md:mx-0">
                <Globe className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2 text-center md:text-left">3. Publish</h3>
              <p className="text-zinc-500 text-sm text-center md:text-left">
                Content is deployed to web platforms, social channels, and CMS pipelines instantly.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkflowViz;
