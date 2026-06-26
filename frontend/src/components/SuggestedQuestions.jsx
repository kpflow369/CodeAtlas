import React from 'react';
import { FiMessageCircle } from 'react-icons/fi';

const SuggestedQuestions = ({ onSelect }) => {
  const questions = [
    'Explain project architecture',
    'Generate resume bullet points',
    'What technologies are used?',
    'Explain OrderEscrow.sol',
    'Who calls this contract?',
    'How does payment flow work?'
  ];

  return (
    <div className="mb-8">
      <h3 className="text-xs text-gray-500 uppercase tracking-wider font-semibold mb-4 px-1">Suggested Questions</h3>
      <div className="flex flex-wrap gap-2">
        {questions.map((q, idx) => (
          <button
            key={idx}
            onClick={() => onSelect(q)}
            className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/20 transition-all rounded-xl text-sm text-gray-300 shadow-sm"
          >
            <FiMessageCircle className="text-primary/70" />
            {q}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SuggestedQuestions;
