
import React, { useState, useEffect, useCallback } from 'react';
import { generateQuizData } from '../services/geminiService';
import type { QuizQuestion } from '../types';

const Quiz: React.FC = () => {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchQuiz = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setShowScore(false);
    setCurrentQuestionIndex(0);
    setScore(0);
    setSelectedAnswer(null);

    try {
      const data = await generateQuizData();
      setQuestions(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchQuiz();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleAnswerOptionClick = (answer: string) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(answer);
  };

  const handleNextQuestion = () => {
    if (selectedAnswer === questions[currentQuestionIndex].correctAnswer) {
      setScore(score + 1);
    }

    const nextQuestion = currentQuestionIndex + 1;
    if (nextQuestion < questions.length) {
      setCurrentQuestionIndex(nextQuestion);
      setSelectedAnswer(null);
    } else {
      setShowScore(true);
    }
  };

  if (isLoading) {
    return (
      <div className="text-center p-8">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary mx-auto"></div>
        <p className="mt-4 text-lg text-gray-600">Generating a quiz with AI...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center p-8 bg-red-100 text-red-700 rounded-lg">
        <h3 className="text-xl font-bold">Error</h3>
        <p>{error}</p>
        <button onClick={fetchQuiz} className="mt-4 px-4 py-2 bg-primary text-white rounded-lg hover:bg-purple-700 transition">
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-2xl p-6 sm:p-8">
      <h2 className="text-3xl font-bold text-center text-primary mb-6">Test Your Knowledge</h2>
      {showScore ? (
        <div className="text-center">
          <h3 className="text-2xl font-semibold mb-4">You scored {score} out of {questions.length}</h3>
          <button onClick={fetchQuiz} className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-purple-700 transition">
            Play Again
          </button>
        </div>
      ) : (
        <>
          {questions.length > 0 && (
            <div>
              <div className="mb-4">
                <span className="text-lg font-semibold text-gray-700">Question {currentQuestionIndex + 1}/{questions.length}</span>
                <p className="text-xl mt-2">{questions[currentQuestionIndex].question}</p>
              </div>
              <div className="space-y-3">
                {questions[currentQuestionIndex].options.map((option) => {
                  const isSelected = selectedAnswer === option;
                  const isCorrect = questions[currentQuestionIndex].correctAnswer === option;
                  let buttonClass = 'w-full text-left p-4 rounded-lg border-2 transition-colors duration-200 ';

                  if (selectedAnswer) {
                    if (isCorrect) {
                       buttonClass += 'bg-green-100 border-green-500 text-green-800';
                    } else if (isSelected) {
                       buttonClass += 'bg-red-100 border-red-500 text-red-800';
                    } else {
                       buttonClass += 'bg-gray-100 border-gray-200 text-gray-500';
                    }
                  } else {
                    buttonClass += 'bg-white hover:bg-purple-50 hover:border-primary border-gray-300';
                  }

                  return (
                    <button
                      key={option}
                      onClick={() => handleAnswerOptionClick(option)}
                      className={buttonClass}
                      disabled={selectedAnswer !== null}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
              <div className="text-right mt-6">
                 {selectedAnswer && (
                    <button onClick={handleNextQuestion} className="px-8 py-3 bg-primary text-white rounded-lg hover:bg-purple-700 transition">
                      {currentQuestionIndex < questions.length - 1 ? 'Next' : 'Finish'}
                    </button>
                 )}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Quiz;
