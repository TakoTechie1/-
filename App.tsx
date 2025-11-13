
import React, { useState } from 'react';
import type { View } from './types';
import Header from './components/Header';
import Home from './components/Home';
import ChatAssistant from './components/ChatAssistant';
import Flashcards from './components/Flashcards';
import Quiz from './components/Quiz';

const App: React.FC = () => {
  const [view, setView] = useState<View>('home');

  const renderView = () => {
    switch (view) {
      case 'chat':
        return <ChatAssistant />;
      case 'flashcards':
        return <Flashcards />;
      case 'quiz':
        return <Quiz />;
      case 'home':
      default:
        return <Home />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-purple-50 to-blue-100 text-dark-text font-sans">
      <Header currentView={view} setView={setView} />
      <main className="p-4 sm:p-6 md:p-8 max-w-7xl mx-auto">
        {renderView()}
      </main>
    </div>
  );
};

export default App;
