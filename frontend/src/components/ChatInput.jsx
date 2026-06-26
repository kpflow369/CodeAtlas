import React, { useState } from 'react';
import { FiSend } from 'react-icons/fi';

const ChatInput = ({ onSend, isLoading }) => {
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim() && !isLoading) {
      onSend(message);
      setMessage('');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative mt-4">
      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Ask anything about this repository..."
        className="w-full bg-surface/80 border border-white/10 text-white rounded-2xl pl-6 pr-16 py-4 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all shadow-lg backdrop-blur-md resize-none scrollbar-hide text-sm"
        rows="1"
        disabled={isLoading}
        style={{ minHeight: '56px', maxHeight: '150px' }}
      />
      <button
        type="submit"
        disabled={!message.trim() || isLoading}
        className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-primary/20 hover:bg-primary text-primary hover:text-white disabled:opacity-50 disabled:hover:bg-primary/20 disabled:hover:text-primary rounded-xl flex items-center justify-center transition-all"
      >
        <FiSend />
      </button>
    </form>
  );
};

export default ChatInput;
