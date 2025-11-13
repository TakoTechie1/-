
import React, { useState, useEffect, useCallback } from 'react';
import { generateFlashcardData } from '../services/geminiService';
import type { Flashcard } from '../types';

const Flashcards: React.FC = () => {
  const [flashcards, setFlashcards] = useState<Flashcard[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchFlashcards = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await generateFlashcardData();
      setFlashcards(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, []);
  
  useEffect(() => {
    fetchFlashcards();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIndex((prevIndex) => (prevIndex + 1) % flashcards.length);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setCurrentIndex((prevIndex) => (prevIndex - 1 + flashcards.length) % flashcards.length);
  };
  
  if (isLoading) {
    return (
        <div className="text-center p-8">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary mx-auto"></div>
            <p className="mt-4 text-lg text-gray-600">Generating flashcards with AI...</p>
        </div>
    );
  }

  if (error) {
    return (
      <div className="text-center p-8 bg-red-100 text-red-700 rounded-lg">
        <h3 className="text-xl font-bold">Error</h3>
        <p>{error}</p>
        <button onClick={fetchFlashcards} className="mt-4 px-4 py-2 bg-primary text-white rounded-lg hover:bg-purple-700 transition">
          Try Again
        </button>
      </div>
    );
  }

  if (flashcards.length === 0) {
    return <div className="text-center p-8">No flashcards available.</div>;
  }
  
  const currentCard = flashcards[currentIndex];

  return (
    <div className="max-w-2xl mx-auto text-center">
      <h2 className="text-3xl font-bold text-primary mb-6">Flashcards</h2>
      <div className="perspective-1000">
        <div 
            className={`relative w-full h-80 rounded-xl shadow-lg transition-transform duration-700 transform-style-3d ${isFlipped ? 'rotate-y-180' : ''}`}
            onClick={() => setIsFlipped(!isFlipped)}
        >
          {/* Front of card */}
          <div className="absolute w-full h-full backface-hidden bg-white rounded-xl flex items-center justify-center p-6 cursor-pointer">
            <p className="text-2xl font-semibold text-dark-text">{currentCard.term}</p>
          </div>
          {/* Back of card */}
          <div className="absolute w-full h-full backface-hidden bg-secondary text-white rounded-xl flex items-center justify-center p-6 cursor-pointer rotate-y-180">
            <p className="text-md">{currentCard.definition}</p>
          </div>
        </div>
      </div>
      <div className="mt-6">
        <p className="text-gray-500">{currentIndex + 1} / {flashcards.length}</p>
      </div>
      <div className="flex justify-center space-x-4 mt-4">
        <button onClick={handlePrev} className="px-6 py-2 bg-gray-200 text-dark-text rounded-lg hover:bg-gray-300 transition">Previous</button>
        <button onClick={handleNext} className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-purple-700 transition">Next</button>
      </div>
    </div>
  );
};

export default Flashcards;
