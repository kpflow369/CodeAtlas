import React from 'react';
import { FiMessageSquare, FiSettings, FiGithub, FiFolder, FiLayout } from 'react-icons/fi';

const Sidebar = ({ currentView, setCurrentView }) => {
  return (
    <div className="hidden md:flex flex-col w-64 h-full bg-surface/50 border-r border-white/5 p-4 flex-shrink-0 backdrop-blur-md">
      {/* Logo Area */}
      <div className="flex items-center gap-3 mb-8 px-2 cursor-pointer" onClick={() => setCurrentView('hero')}>
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg shadow-primary/20">
          <FiGithub className="text-white text-xl" />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight text-white">CodeAtlas</h1>
          <p className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold">AI Repo Assistant</p>
        </div>
      </div>

      {/* Navigation */}
      <div className="space-y-1 mb-8">
        <button 
          onClick={() => setCurrentView('chat')}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 ${currentView === 'chat' ? 'bg-primary/10 text-primary font-medium' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
        >
          <FiMessageSquare className={currentView === 'chat' ? 'text-primary' : 'text-gray-400'} />
          Chat
        </button>
        <button 
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition-all duration-200"
        >
          <FiLayout className="text-gray-400" />
          Repository Overview
        </button>
        <button 
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition-all duration-200"
        >
          <FiSettings className="text-gray-400" />
          Settings
        </button>
      </div>

      <div className="h-px bg-white/5 w-full mb-6"></div>

      {/* Recent Repositories */}
      <div className="flex-1 overflow-y-auto scrollbar-hide">
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4 px-3">Recent Repositories</h3>
        <div className="space-y-1">
          {['ChainBite', 'Hotel Booking', 'CodeAtlas'].map((repo) => (
            <button key={repo} className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-gray-400 hover:text-white hover:bg-white/5 transition-all duration-200 group">
              <FiFolder className="text-gray-500 group-hover:text-secondary transition-colors" />
              <span className="truncate">{repo}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Bottom Profile */}
      <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between px-2">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-sm font-bold text-white shadow-md">
            KP
          </div>
          <span className="text-sm font-medium text-gray-300">Profile</span>
        </div>
        <FiSettings className="text-gray-500 hover:text-white cursor-pointer transition-colors" />
      </div>
    </div>
  );
};

export default Sidebar;
