import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Hero from '../components/Hero';
import LoadingScreen from '../components/LoadingScreen';
import RepositorySummary from '../components/RepositorySummary';
import ChatWindow from '../components/ChatWindow';
import { analyzeRepository, chatWithRepository } from '../services/api';

const Home = () => {
  const [view, setView] = useState('hero'); // 'hero', 'loading', 'chat'
  const [repoSummary, setRepoSummary] = useState(null);
  const [messages, setMessages] = useState([]);
  const [isChatLoading, setIsChatLoading] = useState(false);
  const [currentRepoUrl, setCurrentRepoUrl] = useState('');

  const handleAnalyze = async (url) => {
    setCurrentRepoUrl(url);
    setView('loading');
    
    try {
      const response = await analyzeRepository(url);
      if (response.data.success) {
        setRepoSummary(response.data.summary);
        setView('chat');
        setMessages([]);
      }
    } catch (error) {
      console.error('Failed to analyze repository', error);
      setView('hero');
    }
  };

  const handleSendMessage = async (content) => {
    const newUserMessage = {
      role: 'user',
      content,
      timestamp: new Date().toISOString()
    };
    
    setMessages(prev => [...prev, newUserMessage]);
    setIsChatLoading(true);

    try {
      const response = await chatWithRepository(content, { repoUrl: currentRepoUrl });
      
      const newAiMessage = {
        role: 'ai',
        content: response.data.reply,
        relevantFiles: response.data.relevantFiles,
        timestamp: new Date().toISOString()
      };
      
      setMessages(prev => [...prev, newAiMessage]);
    } catch (error) {
      console.error('Chat failed', error);
      setMessages(prev => [...prev, {
        role: 'ai',
        content: 'Sorry, I encountered an error while processing your request.',
        timestamp: new Date().toISOString()
      }]);
    } finally {
      setIsChatLoading(false);
    }
  };

  return (
    <div className="flex w-full h-full">
      <Sidebar currentView={view} setCurrentView={setView} />
      
      <main className="flex-1 flex flex-col h-full relative overflow-hidden">
        {/* Abstract background gradient */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[120px] pointer-events-none"></div>
        
        <div className="flex-1 overflow-hidden p-6 md:p-8">
          <div className="max-w-5xl mx-auto h-full flex flex-col">
            {view === 'hero' && <Hero onAnalyze={handleAnalyze} />}
            {view === 'loading' && <LoadingScreen />}
            {view === 'chat' && (
              <div className="flex-1 flex flex-col h-full animate-fade-in">
                <RepositorySummary summary={repoSummary} />
                <ChatWindow 
                  messages={messages} 
                  onSendMessage={handleSendMessage} 
                  isLoading={isChatLoading} 
                />
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Home;
