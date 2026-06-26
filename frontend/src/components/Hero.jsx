import React, { useState } from 'react';
import { FiArrowRight, FiGithub } from 'react-icons/fi';

const Hero = ({ onAnalyze }) => {
  const [url, setUrl] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (url.trim()) {
      onAnalyze(url);
    }
  };

  const technologies = [
    'Python', 'Java', 'JavaScript', 'TypeScript', 'React', 
    'Node.js', 'C++', 'Go', 'Rust', 'Solidity'
  ];

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 animate-fade-in relative z-10">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] -z-10 pointer-events-none"></div>

      <div className="max-w-3xl w-full text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300 mb-8 backdrop-blur-sm">
          <span className="w-2 h-2 rounded-full bg-secondary animate-pulse-soft"></span>
          CodeAtlas AI Engine v1.0
        </div>

        <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6 leading-tight">
          Understand Any <span className="text-gradient">GitHub Repository</span> Instantly
        </h1>
        
        <p className="text-lg md:text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
          Analyze repositories using AI. Understand architecture. Generate resume bullet points. Ask intelligent questions about any codebase.
        </p>

        <form onSubmit={handleSubmit} className="relative max-w-2xl mx-auto mb-16">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <FiGithub className="text-gray-400 text-xl" />
          </div>
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://github.com/username/repository"
            className="w-full bg-surface/50 border border-white/10 text-white rounded-2xl pl-12 pr-40 py-4 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all shadow-lg backdrop-blur-md text-lg placeholder-gray-500"
            required
          />
          <button
            type="submit"
            disabled={!url.trim()}
            className="absolute right-2 top-2 bottom-2 bg-gradient-to-r from-primary to-secondary hover:opacity-90 disabled:opacity-50 text-white font-medium rounded-xl px-6 transition-all flex items-center gap-2 shadow-lg shadow-primary/20"
          >
            Analyze <FiArrowRight className="text-lg hidden sm:block" />
          </button>
        </form>

        <div>
          <p className="text-sm text-gray-500 uppercase tracking-widest font-semibold mb-6">Supported Technologies</p>
          <div className="flex flex-wrap justify-center gap-3">
            {technologies.map(tech => (
              <span key={tech} className="px-4 py-2 rounded-lg bg-white/5 border border-white/5 text-gray-300 text-sm font-medium hover:bg-white/10 hover:border-white/10 transition-all cursor-default">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
