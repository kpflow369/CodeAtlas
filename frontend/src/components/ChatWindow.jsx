import React, { useRef, useEffect } from 'react';
import ChatMessage from './ChatMessage';
import ChatInput from './ChatInput';
import SuggestedQuestions from './SuggestedQuestions';

const ChatWindow = ({ messages, onSendMessage, isLoading }) => {
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  return (
    <div className="flex-1 flex flex-col h-full relative z-10">
      <div className="flex-1 overflow-y-auto scrollbar-hide pb-32">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-8">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg shadow-primary/20 mb-6">
              <span className="text-3xl text-white font-bold">CA</span>
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Welcome to CodeAtlas AI</h2>
            <p className="text-gray-400 mb-12 max-w-md">I've successfully indexed this repository. Ask me anything about the architecture, code flow, or specific files.</p>
            <SuggestedQuestions onSelect={onSendMessage} />
          </div>
        ) : (
          <div className="space-y-6">
            {messages.map((msg, idx) => (
              <ChatMessage key={idx} message={msg} />
            ))}
            {isLoading && (
              <div className="flex gap-4 p-6 rounded-2xl bg-surface/50 border border-white/5 animate-fade-in">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                  <span className="text-white text-xs">AI</span>
                </div>
                <div className="flex items-center gap-1.5 h-8">
                  <span className="w-2 h-2 rounded-full bg-gray-500 animate-bounce"></span>
                  <span className="w-2 h-2 rounded-full bg-gray-500 animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                  <span className="w-2 h-2 rounded-full bg-gray-500 animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      <div className="absolute bottom-0 left-0 right-0 pt-6 pb-2 bg-gradient-to-t from-background via-background/90 to-transparent">
        <ChatInput onSend={onSendMessage} isLoading={isLoading} />
      </div>
    </div>
  );
};

export default ChatWindow;
