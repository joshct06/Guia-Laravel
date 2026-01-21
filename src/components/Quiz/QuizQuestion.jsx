import React from 'react';

const QuizQuestion = ({ question, onAnswer }) => {
  return (
    <div className="card">
      <h3 className="text-2xl font-bold mb-6">{question.question}</h3>
      
      <div className="space-y-4">
        {question.options.map((option, index) => (
          <button
            key={index}
            onClick={() => onAnswer(index)}
            className="w-full text-left p-4 border rounded-lg hover:bg-laravel-light hover:border-laravel-red transition duration-200"
          >
            <div className="flex items-center">
              <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full border border-gray-300 mr-4">
                {String.fromCharCode(65 + index)}
              </div>
              <span>{option}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuizQuestion; 