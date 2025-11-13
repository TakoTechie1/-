
import React from 'react';

const Home: React.FC = () => {
  return (
    <div className="text-center">
      <div className="bg-white rounded-xl shadow-lg p-8 transform hover:scale-105 transition-transform duration-300">
        <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary mb-4">
          Humanoid Robots: Technology of the Future
        </h1>
        <p className="text-lg text-gray-600 mb-2">
          Presented by: Tamar Khatiashvili
        </p>
        <p className="max-w-3xl mx-auto text-gray-500 mt-6">
          Welcome to the Humanoid Robots Interactive Learning Hub! Explore the fascinating world of humanoid robotics through our AI-powered chat assistant, review key concepts with flashcards, and test your knowledge with quizzes. Select an activity from the navigation bar to begin your journey.
        </p>
      </div>
      <div className="mt-8">
        <img 
          src="https://picsum.photos/seed/robot/800/400" 
          alt="Humanoid Robot"
          className="mx-auto rounded-lg shadow-2xl"
        />
      </div>
    </div>
  );
};

export default Home;
