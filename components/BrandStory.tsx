import React, { useEffect, useState } from 'react';
import { CheckCircle2, TrendingUp, ShieldCheck, Globe, Loader2, PlayCircle, BarChart3, FileText } from 'lucide-react';

const BrandStory: React.FC = () => {
  const [activeTaskIndex, setActiveTaskIndex] = useState(0);
  
  // Simulated bot tasks
  const tasks = [
    { icon: TrendingUp, text: "Scanning Market Trends", status: "complete" },
    { icon: FileText, text: "Drafting Viral Content", status: "complete" },
    { icon: PlayCircle, text: "Synthesizing Video", status: "processing" },
    { icon: BarChart3, text: "Optimizing Ad Spend", status: "waiting" },
  ];

  // Animation loop
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTaskIndex((prev) => (prev + 1) % tasks.length);
    }, 2500);
    return () => clearInterval(interval);
  }, [tasks.length]);

  return (
    <section className="py-20 bg-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-sm font-semibold text-purple-400 tracking-wide uppercase mb-2">
              Why MediaBot.ai?
            </h2>
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
              A Category-Defining Domain for the AI Media Revolution
            </h3>
            <div className="prose prose-invert text-zinc-400 mb-8">
              <p>
                In the digital economy, your domain is your address, your handshake, and your brand equity rolled into one.
                <strong> MediaBot.ai</strong> is pristine, descriptive, and commands immediate authority in the $10B+ media automation market.
              </p>
              <p>
                Whether you are building synthetic avatars, automated newsrooms, or enterprise video tools, this name positions you instantly as a market leader.
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { icon: CheckCircle2, text: "Short & Memorable (2 Syllables)" },
                { icon: TrendingUp, text: "High-Growth Industry (.ai)" },
                { icon: ShieldCheck, text: "Enterprise Trust" },
                { icon: Globe, text: "Global Appeal" },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center space-x-3 text-white">
                  <item.icon className="w-5 h-5 text-purple-500" />
                  <span className="font-medium">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative">
             <div className="absolute -inset-4 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-xl opacity-20 blur-2xl"></div>
             <div className="relative bg-zinc-950 border border-zinc-800 p-8 rounded-xl shadow-2xl overflow-hidden">
                <div className="flex items-center justify-between mb-8 border-b border-zinc-800 pb-4">
                   <div className="flex items-center space-x-2">
                     <div className="w-3 h-3 rounded-full bg-red-500"></div>
                     <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                     <div className="w-3 h-3 rounded-full bg-green-500"></div>
                     <span className="ml-4 text-sm text-zinc-400 font-mono">MediaBot.ai OS</span>
                   </div>
                   <span className="bg-green-500/10 text-green-400 px-3 py-1 rounded-full text-xs font-semibold border border-green-500/20 animate-pulse">Online</span>
                </div>
                
                {/* Simulated Task List Animation */}
                <div className="space-y-4">
                   {tasks.map((task, idx) => {
                     // Determine visual state based on active index animation cycle
                     let visualStatus: 'complete' | 'processing' | 'waiting' = 'waiting';
                     if (activeTaskIndex > idx) visualStatus = 'complete';
                     else if (activeTaskIndex === idx) visualStatus = 'processing';
                     else visualStatus = 'waiting';

                     return (
                       <div key={idx} className={`flex items-center justify-between p-3 rounded-lg border transition-all duration-500 ${
                         visualStatus === 'processing' 
                           ? 'bg-zinc-900 border-purple-500/50' 
                           : visualStatus === 'complete' 
                             ? 'bg-zinc-900/30 border-zinc-800 opacity-60'
                             : 'bg-transparent border-transparent opacity-40'
                       }`}>
                         <div className="flex items-center space-x-3">
                           <div className={`p-2 rounded-md ${visualStatus === 'processing' ? 'bg-purple-500/20 text-purple-400' : 'bg-zinc-800 text-zinc-500'}`}>
                              <task.icon className="w-4 h-4" />
                           </div>
                           <span className={`text-sm font-medium ${visualStatus === 'processing' ? 'text-white' : 'text-zinc-400'}`}>
                             {task.text}
                           </span>
                         </div>
                         <div>
                            {visualStatus === 'complete' && <CheckCircle2 className="w-4 h-4 text-green-500" />}
                            {visualStatus === 'processing' && <Loader2 className="w-4 h-4 text-purple-500 animate-spin" />}
                         </div>
                       </div>
                     );
                   })}
                </div>

                <div className="mt-6 pt-4 border-t border-zinc-800">
                  <div className="flex justify-between items-center text-xs text-zinc-500 font-mono">
                    <span>CPU: 34%</span>
                    <span>MEM: 12GB</span>
                    <span>UPTIME: 99.99%</span>
                  </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandStory;