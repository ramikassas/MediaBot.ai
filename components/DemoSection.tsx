import React, { useState, useRef } from 'react';
import { 
  Sparkles, 
  MessageSquare, 
  Image as ImageIcon, 
  Video, 
  Search, 
  BrainCircuit, 
  Mic, 
  Play,
  Loader2,
  Megaphone,
  Newspaper
} from 'lucide-react';
import * as GeminiService from '../services/geminiService';
import { ImageSize, MediaType } from '../types';

declare global {
  interface Window {
    webkitAudioContext: typeof AudioContext;
  }
}

// Extended MediaType for new demos
enum ExtendedMediaType {
  CHAT = 'chat',
  SEARCH = 'search',
  THINKING = 'thinking',
  IMAGE = 'image',
  VIDEO = 'video',
  SPEECH = 'speech',
  AD_STUDIO = 'ad_studio',
  NEWS_BOT = 'news_bot'
}

const DemoSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ExtendedMediaType | MediaType>(MediaType.CHAT);
  
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [output, setOutput] = useState<any>(null);
  
  const [imageSize, setImageSize] = useState<ImageSize>(ImageSize.OneK);
  const [videoAspectRatio, setVideoAspectRatio] = useState<'16:9'|'9:16'>('16:9');
  
  const handleRunDemo = async () => {
    // If empty, use a default prompt for the simulation
    const effectivePrompt = prompt.trim() || "Simulation Input";
    
    setIsLoading(true);
    setOutput(null);

    try {
      switch (activeTab) {
        case MediaType.CHAT:
          const chatRes = await GeminiService.generateStandardChat(effectivePrompt);
          setOutput(chatRes);
          break;
        case MediaType.SEARCH:
          const searchRes = await GeminiService.generateSearchChat(effectivePrompt);
          setOutput(searchRes);
          break;
        case MediaType.THINKING:
          const thinkRes = await GeminiService.generateThinkingChat(effectivePrompt);
          setOutput(thinkRes);
          break;
        case MediaType.IMAGE:
          const imgRes = await GeminiService.generateImage(effectivePrompt, imageSize);
          setOutput(imgRes);
          break;
        case MediaType.VIDEO:
          const vidRes = await GeminiService.generateVideo(effectivePrompt, videoAspectRatio);
          setOutput(vidRes);
          break;
        case MediaType.SPEECH:
          await GeminiService.generateSpeech(effectivePrompt);
          setOutput("Audio simulation complete. (Voice synthesis demonstration)");
          break;
        case ExtendedMediaType.AD_STUDIO:
          const adRes = await GeminiService.generateAdCreative(effectivePrompt);
          setOutput(adRes);
          break;
        case ExtendedMediaType.NEWS_BOT:
          const newsRes = await GeminiService.generateNewsArticle(effectivePrompt);
          setOutput(newsRes);
          break;
      }
    } catch (e) {
      console.error(e);
      setOutput("Simulation error.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div id="demo-section" className="py-24 bg-zinc-900 border-y border-zinc-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-purple-900/30 text-purple-300 px-3 py-1 rounded-full text-sm font-medium mb-4 border border-purple-500/20">
            <Sparkles className="w-4 h-4" />
            <span>Interactive Capability Preview</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Build the Future on MediaBot.ai
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            These interactive demos simulate the powerful applications you could build on this domain.
            <br/><span className="text-zinc-500 text-sm">(Functionality simulated for demonstration purposes)</span>
          </p>
        </div>

        {/* Demo Interface */}
        <div className="bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl">
          {/* Tabs */}
          <div className="flex overflow-x-auto border-b border-zinc-800 bg-zinc-900/50 scrollbar-hide">
            {[
              { id: MediaType.CHAT, icon: MessageSquare, label: 'Fast Chat' },
              { id: ExtendedMediaType.AD_STUDIO, icon: Megaphone, label: 'Ad Studio' },
              { id: ExtendedMediaType.NEWS_BOT, icon: Newspaper, label: 'News Bot' },
              { id: MediaType.THINKING, icon: BrainCircuit, label: 'Deep Logic' },
              { id: MediaType.SEARCH, icon: Search, label: 'Research' },
              { id: MediaType.IMAGE, icon: ImageIcon, label: 'Image Gen' },
              { id: MediaType.VIDEO, icon: Video, label: 'Video Studio' },
              { id: MediaType.SPEECH, icon: Mic, label: 'Voice Synth' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id as any);
                  setOutput(null);
                  setPrompt('');
                }}
                className={`flex items-center space-x-2 px-6 py-4 text-sm font-medium transition-colors whitespace-nowrap
                  ${activeTab === tab.id 
                    ? 'text-white bg-zinc-800 border-b-2 border-purple-500' 
                    : 'text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900'}`}
              >
                <tab.icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Controls Area */}
          <div className="p-6 md:p-8">
            <div className="space-y-6">
              
              {/* Contextual Inputs */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-zinc-400">
                  {activeTab === MediaType.IMAGE ? 'Image Prompt' : 
                   activeTab === MediaType.VIDEO ? 'Video Description' : 
                   activeTab === MediaType.SPEECH ? 'Text to Speak' : 
                   activeTab === ExtendedMediaType.AD_STUDIO ? 'Brand Name & Product' :
                   activeTab === ExtendedMediaType.NEWS_BOT ? 'News Topic' :
                   'Enter your prompt'}
                </label>
                <div className="relative">
                  <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder={
                      activeTab === MediaType.SEARCH ? "Search for real-time market data..." :
                      activeTab === MediaType.THINKING ? "Ask a complex logic puzzle..." :
                      activeTab === ExtendedMediaType.AD_STUDIO ? "e.g. MediaBot - AI Automation Tool" :
                      activeTab === ExtendedMediaType.NEWS_BOT ? "e.g. The rise of synthetic media" :
                      "Type something..."
                    }
                    className="w-full bg-zinc-900 border border-zinc-700 rounded-lg p-4 text-white placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-purple-500/50 resize-none h-32"
                  />
                  <div className="absolute bottom-3 right-3 flex space-x-2">
                     <button
                      onClick={handleRunDemo}
                      disabled={isLoading}
                      className="bg-white text-black hover:bg-zinc-200 disabled:opacity-50 disabled:cursor-not-allowed px-4 py-2 rounded-md font-semibold text-sm flex items-center transition-all"
                    >
                      {isLoading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Play className="w-4 h-4 mr-2" />}
                      Simulate Output
                    </button>
                  </div>
                </div>
              </div>

              {/* Settings for specific modalities */}
              {activeTab === MediaType.IMAGE && (
                <div className="flex space-x-4">
                  <div className="flex items-center space-x-2">
                    <span className="text-zinc-500 text-sm">Size:</span>
                    <select 
                      value={imageSize}
                      onChange={(e) => setImageSize(e.target.value as ImageSize)}
                      className="bg-zinc-900 border border-zinc-700 text-white text-sm rounded px-2 py-1 focus:outline-none"
                    >
                      <option value={ImageSize.OneK}>1K</option>
                      <option value={ImageSize.TwoK}>2K (Pro)</option>
                      <option value={ImageSize.FourK}>4K (Pro)</option>
                    </select>
                  </div>
                </div>
              )}

              {activeTab === MediaType.VIDEO && (
                <div className="flex items-center justify-between bg-purple-900/10 border border-purple-500/20 p-3 rounded-md">
                   <div className="flex items-center space-x-2">
                    <span className="text-zinc-500 text-sm">Aspect Ratio:</span>
                    <select 
                      value={videoAspectRatio}
                      onChange={(e) => setVideoAspectRatio(e.target.value as any)}
                      className="bg-zinc-900 border border-zinc-700 text-white text-sm rounded px-2 py-1 focus:outline-none"
                    >
                      <option value="16:9">Landscape (16:9)</option>
                      <option value="9:16">Portrait (9:16)</option>
                    </select>
                  </div>
                </div>
              )}

              {/* Output Area */}
              <div className="min-h-[200px] bg-zinc-900/50 rounded-lg border border-zinc-800 p-6 flex flex-col items-center justify-center relative overflow-hidden">
                {isLoading ? (
                  <div className="flex flex-col items-center text-zinc-500 z-10">
                    <Loader2 className="w-8 h-8 animate-spin mb-2" />
                    <p className="text-sm animate-pulse">Processing Simulation...</p>
                  </div>
                ) : output ? (
                  <div className="w-full z-10">
                    {activeTab === MediaType.IMAGE && typeof output === 'string' ? (
                      <div className="text-center">
                        <img src={output} alt="Generated" className="max-w-full max-h-[400px] rounded shadow-lg mx-auto mb-2" />
                        <span className="text-xs text-zinc-500">Simulated Image Result</span>
                      </div>
                    ) : activeTab === MediaType.VIDEO && typeof output === 'string' ? (
                       <div className="text-center">
                        <video controls className="max-w-full max-h-[400px] rounded shadow-lg mx-auto mb-2">
                          <source src={output} type="video/mp4" />
                          Your browser does not support video.
                        </video>
                        <span className="text-xs text-zinc-500">Simulated Video Result</span>
                      </div>
                    ) : activeTab === MediaType.SEARCH && typeof output === 'object' ? (
                      <div className="space-y-4 text-left w-full">
                         <div className="prose prose-invert max-w-none">
                            <p className="text-zinc-200">{output.text}</p>
                         </div>
                         {output.sources && output.sources.length > 0 && (
                           <div className="pt-4 border-t border-zinc-800">
                              <h4 className="text-xs uppercase font-semibold text-zinc-500 mb-2">Sources (Simulated)</h4>
                              <ul className="space-y-1">
                                {output.sources.map((s: any, idx: number) => (
                                  <li key={idx}>
                                    <span className="text-purple-400 hover:text-purple-300 text-sm truncate block cursor-pointer">
                                      {s.title || s.uri}
                                    </span>
                                  </li>
                                ))}
                              </ul>
                           </div>
                         )}
                      </div>
                    ) : activeTab === ExtendedMediaType.AD_STUDIO && typeof output === 'object' ? (
                      <div className="bg-zinc-800 p-6 rounded-lg border border-zinc-700 max-w-md mx-auto">
                         <div className="text-xs text-zinc-400 uppercase tracking-widest mb-4">Ad Preview</div>
                         <h3 className="text-xl font-bold text-white mb-2">{output.headline}</h3>
                         <div className="h-40 bg-zinc-700 rounded mb-4 flex items-center justify-center text-zinc-500">
                           [AI Generated Visual]
                         </div>
                         <p className="text-zinc-300 text-sm mb-4">{output.copy}</p>
                         <button className="w-full bg-blue-600 text-white py-2 rounded font-medium text-sm">Learn More</button>
                      </div>
                    ) : (
                      <div className="w-full">
                        <p className="text-zinc-200 whitespace-pre-wrap text-left font-mono text-sm">{typeof output === 'string' ? output : JSON.stringify(output, null, 2)}</p>
                      </div>
                    )}
                  </div>
                ) : (
                  <p className="text-zinc-600 text-sm z-10">Output will appear here</p>
                )}
                
                {/* Background decorative grid */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none"></div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DemoSection;