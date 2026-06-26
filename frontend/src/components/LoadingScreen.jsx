import React, { useEffect, useState } from 'react';
import { FiCheckCircle, FiCircle } from 'react-icons/fi';

const LoadingScreen = () => {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    'Cloning Repository',
    'Reading Files',
    'Creating Embeddings',
    'Building Vector Index',
    'Repository Ready'
  ];

  useEffect(() => {
    // Simulate progression through steps based on api delay
    const totalTime = 4000;
    const stepTime = totalTime / steps.length;
    
    const timer = setInterval(() => {
      setCurrentStep(prev => {
        if (prev < steps.length - 1) return prev + 1;
        clearInterval(timer);
        return prev;
      });
    }, stepTime);

    return () => clearInterval(timer);
  }, [steps.length]);

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 animate-fade-in z-10">
      <div className="max-w-md w-full glass-card p-8 relative overflow-hidden">
        {/* Animated background gradient */}
        <div className="absolute -top-32 -right-32 w-64 h-64 bg-primary/20 rounded-full blur-[80px]"></div>
        <div className="absolute -bottom-32 -left-32 w-64 h-64 bg-secondary/20 rounded-full blur-[80px]"></div>
        
        <h2 className="text-2xl font-bold text-white mb-8 text-center relative z-10">Analyzing Repository</h2>
        
        <div className="space-y-6 relative z-10">
          {steps.map((step, index) => {
            const isActive = index === currentStep;
            const isCompleted = index < currentStep;
            
            return (
              <div key={step} className={`flex items-center gap-4 transition-all duration-300 ${isActive ? 'opacity-100 scale-105' : isCompleted ? 'opacity-70' : 'opacity-30'}`}>
                <div className={`flex-shrink-0 transition-colors duration-300 ${isCompleted ? 'text-green-400' : isActive ? 'text-primary animate-pulse' : 'text-gray-500'}`}>
                  {isCompleted ? <FiCheckCircle className="text-xl" /> : <FiCircle className="text-xl" />}
                </div>
                <span className={`text-lg font-medium transition-colors duration-300 ${isActive ? 'text-white' : 'text-gray-300'}`}>
                  {step}
                  {isActive && <span className="ml-1 inline-flex space-x-1">
                    <span className="animate-bounce inline-block">.</span>
                    <span className="animate-bounce inline-block" style={{ animationDelay: '0.2s' }}>.</span>
                    <span className="animate-bounce inline-block" style={{ animationDelay: '0.4s' }}>.</span>
                  </span>}
                </span>
              </div>
            );
          })}
        </div>

        {/* Progress bar */}
        <div className="w-full h-1.5 bg-white/10 rounded-full mt-10 overflow-hidden relative z-10">
          <div 
            className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-300 ease-out"
            style={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
