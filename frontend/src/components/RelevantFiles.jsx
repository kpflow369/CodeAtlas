import React from 'react';
import { FiFile } from 'react-icons/fi';

const RelevantFiles = ({ files }) => {
  if (!files || files.length === 0) return null;

  return (
    <div className="mt-4 pt-4 border-t border-white/10">
      <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold mb-3">Relevant Files</p>
      <div className="flex flex-wrap gap-2">
        {files.map((file, idx) => (
          <button 
            key={idx}
            className="flex items-center gap-2 px-3 py-1.5 bg-surface/50 border border-white/5 hover:bg-white/10 hover:border-white/20 transition-all rounded-full text-xs text-gray-300 font-mono shadow-sm"
          >
            <FiFile className="text-gray-500" />
            {file}
          </button>
        ))}
      </div>
    </div>
  );
};

export default RelevantFiles;
