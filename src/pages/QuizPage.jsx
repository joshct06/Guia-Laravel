import React, { useState, useEffect } from 'react';
import QuizQuestion from '../components/Quiz/QuizQuestion';
import QuizResults from '../components/Quiz/QuizResults';
import quizQuestions from '../data/quizQuestions.json';

const QuizPage = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [userAnswers, setUserAnswers] = useState([]);
  const [timeLeft, setTimeLeft] = useState(30);

  useEffect(() => {
    if (showResults) return;

    const timer = setTimeout(() => {
      if (timeLeft > 0) {
        setTimeLeft(timeLeft - 1);
      } else {
        handleNextQuestion();
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft, showResults]);

  const handleAnswer = (answerIndex) => {
    const isCorrect = answerIndex === quizQuestions[currentQuestion].correct;
    
    if (isCorrect) {
      setScore(score + 1);
    }

    setUserAnswers([...userAnswers, {
      questionId: quizQuestions[currentQuestion].id,
      selected: answerIndex,
      correct: quizQuestions[currentQuestion].correct
    }]);

    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setTimeLeft(30);
    } else {
      setShowResults(true);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setTimeLeft(30);
    } else {
      setShowResults(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowResults(false);
    setUserAnswers([]);
    setTimeLeft(30);
  };

  return (
    <div className="py-8">
      <div className="container mx-auto px-4 max-w-3xl">
        <h1 className="text-4xl font-bold mb-2">Quiz de Laravel</h1>
        <p className="text-gray-600 mb-8">
          Posa a prova els teus coneixements sobre Laravel
        </p>

        {!showResults ? (
          <>
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <span className="text-lg font-medium">
                    Pregunta {currentQuestion + 1} de {quizQuestions.length}
                  </span>
                </div>
                <div className="text-lg font-medium">
                  Temps: <span className={timeLeft < 10 ? 'text-red-600' : 'text-green-600'}>
                    {timeLeft}s
                  </span>
                </div>
              </div>

              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div 
                  className="bg-laravel-red h-2.5 rounded-full transition-all duration-1000"
                  style={{ width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%` }}
                ></div>
              </div>
            </div>

            <QuizQuestion
              question={quizQuestions[currentQuestion]}
              onAnswer={handleAnswer}
            />

            <div className="mt-8 flex justify-between">
              <button
                onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
                disabled={currentQuestion === 0}
                className="px-6 py-2 border rounded-lg disabled:opacity-50"
              >
                Anterior
              </button>
              <button
                onClick={handleNextQuestion}
                className="btn-primary"
              >
                {currentQuestion === quizQuestions.length - 1 ? 'Finalitzar' : 'Següent'}
              </button>
            </div>
          </>
        ) : (
          <QuizResults
            score={score}
            totalQuestions={quizQuestions.length}
            userAnswers={userAnswers}
            questions={quizQuestions}
            onRestart={restartQuiz}
          />
        )}
      </div>
    </div>
  );
};

export default QuizPage;