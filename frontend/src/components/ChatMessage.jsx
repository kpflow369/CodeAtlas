import React from 'react';
import ReactMarkdown from 'react-markdown';
import { FiGithub, FiUser } from 'react-icons/fi';
import RelevantFiles from './RelevantFiles';

const ChatMessage = ({ message }) => {
  const isAi = message.role === 'ai';

  return (
    <div className={`flex gap-4 p-6 rounded-2xl animate-fade-in ${isAi ? 'bg-surface/50 border border-white/5' : ''}`}>
      <div className="flex-shrink-0">
        {isAi ? (
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg shadow-primary/20">
            <FiGithub className="text-white text-sm" />
          </div>
        ) : (
          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center shadow-md">
            <FiUser className="text-white text-sm" />
          </div>
        )}
      </div>
      
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-2">
          <span className="font-semibold text-white">{isAi ? 'CodeAtlas AI' : 'You'}</span>
          <span className="text-xs text-gray-500">{new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
        </div>
        
        <div className="markdown-body text-sm">
          <ReactMarkdown>{message.content}</ReactMarkdown>
        </div>

        {isAi && message.relevantFiles && (
          <RelevantFiles files={message.relevantFiles} />
        )}
      </div>
    </div>
  );
};

export default ChatMessage;
