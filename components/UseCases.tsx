import React from 'react';
import { 
  Newspaper, 
  Clapperboard, 
  Bot, 
  Share2, 
  Megaphone, 
  Wand2 
} from 'lucide-react';

const cases = [
  {
    icon: Share2,
    title: "Social Media Automation",
    desc: "An AI platform that auto-generates, schedules, and optimizes cross-platform content.",
    tooltip: "Distribution & Virality"
  },
  {
    icon: Clapperboard,
    title: "Video Editing Agent",
    desc: "Intelligent software that edits raw footage into viral clips automatically.",
    tooltip: "Post-Production"
  },
  {
    icon: Newspaper,
    title: "Automated Newsroom",
    desc: "A headless AI publisher that aggregates, writes, and distributes news at scale.",
    tooltip: "Journalism"
  },
  {
    icon: Bot,
    title: "Enterprise Media Ops",
    desc: "Internal infrastructure for large brands to manage media asset workflows.",
    tooltip: "Infrastructure"
  },
  {
    icon: Megaphone,
    title: "Ad Creative Studio",
    desc: "Generate thousands of ad variations (image + copy) in seconds for A/B testing.",
    tooltip: "Marketing"
  },
  {
    icon: Wand2,
    title: "Synthetic Avatars",
    desc: "Realistic AI presenters for corporate training, support, and entertainment.",
    tooltip: "Generative AI"
  }
];

const UseCases: React.FC = () => {
  return (
    <section className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Limitless Potential
          </h2>
          <p className="text-zinc-400 text-lg">
            What will you build with MediaBot.ai?
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cases.map((item, idx) => (
            <div key={idx} className="relative group bg-zinc-900/50 border border-zinc-800 hover:border-purple-500/50 p-8 rounded-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-purple-900/20 overflow-hidden">
              
              {/* Subtle background gradient on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

              {/* Icon with Tooltip */}
              <div className="relative group/icon inline-block mb-6">
                <div className="w-12 h-12 bg-zinc-800 rounded-lg flex items-center justify-center group-hover:bg-purple-900/20 group-hover:scale-110 transition-all duration-300 z-10 relative">
                  <item.icon className="w-6 h-6 text-purple-400" />
                </div>
                
                {/* Tooltip */}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 px-3 py-1.5 bg-zinc-800 text-zinc-100 text-xs font-medium rounded-md border border-zinc-700 opacity-0 transform translate-y-2 group-hover/icon:opacity-100 group-hover/icon:translate-y-0 transition-all duration-200 whitespace-nowrap pointer-events-none shadow-xl z-20">
                  {item.tooltip}
                  {/* Tooltip Arrow */}
                  <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-4 border-transparent border-t-zinc-700"></div>
                </div>
              </div>

              <h3 className="relative z-10 text-xl font-bold text-white mb-3 group-hover:text-purple-300 transition-colors">
                {item.title}
              </h3>
              <p className="relative z-10 text-zinc-400 leading-relaxed group-hover:text-zinc-300 transition-colors">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UseCases;