import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import recipes from '../data/recipes.json';
import { FaSearch, FaFilter, FaBookmark, FaClock } from 'react-icons/fa';
import { useBookmarks } from '../context/BookmarkContext';

const CookbookPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredRecipes, setFilteredRecipes] = useState(recipes);
  const [selectedTag, setSelectedTag] = useState('totes');
  const { toggleBookmark, isBookmarked } = useBookmarks();

  const allTags = ['totes', ...new Set(recipes.flatMap(recipe => recipe.tags))];

  useEffect(() => {
    let filtered = recipes;

    if (searchTerm) {
      filtered = filtered.filter(recipe =>
        recipe.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        recipe.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedTag && selectedTag !== 'totes') {
      filtered = filtered.filter(recipe =>
        recipe.tags.includes(selectedTag)
      );
    }

    setFilteredRecipes(filtered);
  }, [searchTerm, selectedTag]);

  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold mb-2">Receptes Laravel</h1>
        <p className="text-gray-600 mb-8">
          Solucions pràctiques per a problemes comuns de Laravel
        </p>

        <div className="mb-8 flex flex-col md:flex-row gap-4">
          <div className="relative flex-grow">
            <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Cerca receptes..."
              className="w-full pl-12 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-laravel-red"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {allTags.map(tag => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-4 py-2 rounded-full ${selectedTag === tag ? 'bg-laravel-red text-white' : 'bg-gray-200 text-gray-700'}`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRecipes.map(recipe => (
            <div key={recipe.id} className="card group">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center space-x-2">
                  <FaClock className="text-gray-400" />
                  <span className="text-sm text-gray-600">{recipe.time}</span>
                  <span className={`px-3 py-1 rounded-full text-sm ${
                    recipe.difficulty === 'Bàsic' ? 'bg-green-100 text-green-800' :
                    recipe.difficulty === 'Mitjà' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {recipe.difficulty}
                  </span>
                </div>
                <button
                  onClick={() => toggleBookmark('recipes', recipe.id)}
                  className="text-gray-400 hover:text-laravel-red"
                >
                  <FaBookmark className={isBookmarked('recipes', recipe.id) ? 'fill-current' : ''} />
                </button>
              </div>

              <h3 className="text-xl font-bold mb-3 group-hover:text-laravel-red transition">
                {recipe.title}
              </h3>
              <p className="text-gray-600 mb-4">{recipe.description}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {recipe.tags.map(tag => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>

              <Link
                to={`/cookbook/${recipe.id}`}
                className="text-laravel-red font-medium hover:underline inline-flex items-center"
              >
                Veure recepta →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CookbookPage;