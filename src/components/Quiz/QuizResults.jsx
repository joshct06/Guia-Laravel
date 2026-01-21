import React from 'react';
import { FaTrophy, FaRedo, FaCheck, FaTimes } from 'react-icons/fa';

const QuizResults = ({ score, totalQuestions, userAnswers, questions, onRestart }) => {
  const percentage = Math.round((score / totalQuestions) * 100);
  
  const getResultMessage = () => {
    if (percentage >= 90) return "Excel·lent! Ets un expert de Laravel! 🎯";
    if (percentage >= 70) return "Molt bé! Tens bones bases de Laravel! 👍";
    if (percentage >= 50) return "No està malament! Pots millorar! 💪";
    return "Has d'estudiar una mica més! 📚";
  };

  return (
    <div className="card">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full mb-4">
          <FaTrophy className="text-4xl text-white" />
        </div>
        
        <h2 className="text-3xl font-bold mb-2">Resultats del Quiz</h2>
        <p className="text-gray-600 mb-6">{getResultMessage()}</p>
        
        <div className="text-center mb-8">
          <div className="text-6xl font-bold text-laravel-red mb-2">
            {score}/{totalQuestions}
          </div>
          <div className="text-2xl font-semibold mb-4">{percentage}%</div>
          
          <div className="w-full bg-gray-200 rounded-full h-4 mb-2">
            <div 
              className="bg-gradient-to-r from-green-500 to-laravel-red h-4 rounded-full transition-all duration-1000"
              style={{ width: `${percentage}%` }}
            ></div>
          </div>
        </div>
      </div>

      <div className="mb-8">
        <h3 className="text-xl font-bold mb-4">Detall de respostes:</h3>
        <div className="space-y-4">
          {questions.map((question, index) => {
            const userAnswer = userAnswers[index];
            const isCorrect = userAnswer?.selected === question.correct;
            
            return (
              <div key={question.id} className="border rounded-lg p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center">
                    {isCorrect ? (
                      <FaCheck className="text-green-500 mr-2" />
                    ) : (
                      <FaTimes className="text-red-500 mr-2" />
                    )}
                    <span className="font-medium">Pregunta {index + 1}</span>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm ${isCorrect ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {isCorrect ? 'Correcta' : 'Incorrecta'}
                  </span>
                </div>
                <p className="mb-2">{question.question}</p>
                <div className="text-sm text-gray-600">
                  <p><strong>La teva resposta:</strong> {question.options[userAnswer?.selected]}</p>
                  {!isCorrect && (
                    <p><strong>Resposta correcta:</strong> {question.options[question.correct]}</p>
                  )}
                  <p className="mt-2 text-gray-500"><em>{question.explanation}</em></p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex justify-center">
        <button
          onClick={onRestart}
          className="btn-primary flex items-center space-x-2"
        >
          <FaRedo />
          <span>Tornar a intentar</span>
        </button>
      </div>
    </div>
  );
};

export default QuizResults;  