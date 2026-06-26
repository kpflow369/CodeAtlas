import React from 'react';
import { FiFolder, FiCode, FiLayers, FiPackage, FiCpu, FiFileText } from 'react-icons/fi';

const RepositorySummary = ({ summary }) => {
  if (!summary) return null;

  const cards = [
    { label: 'Total Files', value: summary.totalFiles, icon: FiFolder, color: 'text-blue-400' },
    { label: 'Languages', value: summary.languages.join(', '), icon: FiCode, color: 'text-purple-400' },
    { label: 'Frameworks', value: summary.frameworks.join(', '), icon: FiLayers, color: 'text-pink-400' },
    { label: 'Tech Stack', value: summary.techStack.join(', '), icon: FiPackage, color: 'text-orange-400' },
    { label: 'Architecture', value: summary.architecture, icon: FiCpu, color: 'text-green-400' },
    { label: 'Configuration Files', value: summary.configFiles.join(', '), icon: FiFileText, color: 'text-yellow-400' }
  ];

  return (
    <div className="mb-8">
      <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4 px-1">Repository Summary</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map((card, idx) => (
          <div key={idx} className="glass-card p-4 hover:bg-white/10 transition-all duration-300 group cursor-default flex items-start gap-4">
            <div className={`p-3 rounded-xl bg-white/5 group-hover:bg-white/10 transition-colors ${card.color}`}>
              <card.icon className="text-xl" />
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold mb-1">{card.label}</p>
              <p className="text-sm text-gray-200 font-medium">{card.value}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RepositorySummary;
