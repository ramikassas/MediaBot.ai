import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-900 py-12">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-white font-bold text-xl mb-4">MediaBot.ai</p>
        <p className="text-zinc-500 text-sm max-w-lg mx-auto mb-8">
          This site exists only to explain the potential of MediaBot.ai. 
          The domain is available for acquisition exclusively through Atom Marketplace.
        </p>
        <a 
          href="https://www.atom.com/name/MediaBot.ai" 
          target="_blank" 
          rel="noreferrer"
          className="text-purple-500 hover:text-purple-400 text-sm font-medium transition-colors"
        >
          View Listing on Atom &rarr;
        </a>
      </div>
    </footer>
  );
};

export default Footer;