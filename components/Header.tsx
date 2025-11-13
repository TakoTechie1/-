import React from 'react';
import type { View } from '../types';
import { HomeIcon, ChatIcon, FlashcardIcon, QuizIcon } from './icons/NavigationIcons';

interface HeaderProps {
  currentView: View;
  setView: (view: View) => void;
}

const Header: React.FC<HeaderProps> = ({ currentView, setView }) => {
  // Fix: Changed JSX.Element to React.ReactElement to resolve namespace issue.
  const navItems: { view: View; label: string; icon: React.ReactElement }[] = [
    { view: 'home', label: 'Home', icon: <HomeIcon /> },
    { view: 'chat', label: 'Chat', icon: <ChatIcon /> },
    { view: 'flashcards', label: 'Flashcards', icon: <FlashcardIcon /> },
    { view: 'quiz', label: 'Quiz', icon: <QuizIcon /> },
  ];

  return (
    <header className="bg-white/70 backdrop-blur-lg shadow-md sticky top-0 z-10">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 text-primary font-bold text-xl">
              🤖 Humanoid Hub
            </div>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navItems.map((item) => (
                <button
                  key={item.view}
                  onClick={() => setView(item.view)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                    currentView === item.view
                      ? 'bg-primary text-white'
                      : 'text-gray-600 hover:bg-purple-100 hover:text-primary'
                  }`}
                >
                  {item.icon}
                  {item.label}
                </button>
              ))}
            </div>
          </div>
          <div className="md:hidden flex items-center space-x-2">
             {navItems.map((item) => (
                <button
                  key={item.view}
                  onClick={() => setView(item.view)}
                  className={`p-2 rounded-md transition-colors duration-200 ${
                    currentView === item.view
                      ? 'bg-primary text-white'
                      : 'text-gray-600 hover:bg-purple-100'
                  }`}
                  aria-label={item.label}
                >
                  {item.icon}
                </button>
              ))}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;