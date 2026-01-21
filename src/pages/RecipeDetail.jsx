import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import recipes from '../data/recipes.json';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { atomDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { FaArrowLeft, FaBookmark, FaClock, FaListOl } from 'react-icons/fa';
import { useBookmarks } from '../context/BookmarkContext';

const RecipeDetail = () => {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const { toggleBookmark, isBookmarked } = useBookmarks();

  useEffect(() => {
    const foundRecipe = recipes.find(r => r.id === parseInt(id));
    setRecipe(foundRecipe);
  }, [id]);

  if (!recipe) {
    return (
      <div className="py-8">
        <div className="container mx-auto px-4">
          <p>Recepta no trobada</p>
          <Link to="/cookbook" className="text-laravel-red hover:underline">
            Tornar a les receptes
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-6">
          <Link to="/cookbook" className="inline-flex items-center text-laravel-red hover:underline">
            <FaArrowLeft className="mr-2" />
            Tornar a les receptes
          </Link>
        </div>

        <div className="card">
          <div className="flex justify-between items-start mb-6">
            <div>
              <div className="flex items-center space-x-4 mb-2">
                <span className={`px-3 py-1 rounded-full ${
                  recipe.difficulty === 'Bàsic' ? 'bg-green-100 text-green-800' :
                  recipe.difficulty === 'Mitjà' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {recipe.difficulty}
                </span>
                <div className="flex items-center text-gray-600">
                  <FaClock className="mr-2" />
                  {recipe.time}
                </div>
              </div>
              <h1 className="text-3xl font-bold mb-4">{recipe.title}</h1>
              <p className="text-xl text-gray-600 mb-6">{recipe.description}</p>
            </div>
            <button
              onClick={() => toggleBookmark('recipes', recipe.id)}
              className="text-gray-400 hover:text-laravel-red text-2xl"
            >
              <FaBookmark className={isBookmarked('recipes', recipe.id) ? 'fill-current' : ''} />
            </button>
          </div>

          <div className="flex flex-wrap gap-2 mb-8">
            {recipe.tags.map(tag => (
              <span key={tag} className="tag">{tag}</span>
            ))}
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-4 flex items-center">
              <FaListOl className="mr-3" />
              Passos a seguir
            </h2>
            <ol className="space-y-4">
              {recipe.steps.map((step, index) => (
                <li key={index} className="flex">
                  <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-laravel-red text-white font-bold mr-4">
                    {index + 1}
                  </div>
                  <p className="pt-1">{step}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-4">Codi d'exemple</h2>
            <SyntaxHighlighter language="php" style={atomDark} className="rounded-lg">
              {recipe.code}
            </SyntaxHighlighter>
          </div>

          <div className="bg-laravel-light rounded-lg p-6">
            <h3 className="text-xl font-bold mb-3">Explicació</h3>
            <p className="text-gray-700">{recipe.content}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetail;