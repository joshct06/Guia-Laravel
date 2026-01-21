import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import guideTopics from '../data/guideTopics.json';
import { FaSearch, FaFilter, FaBookmark } from 'react-icons/fa';
import { useBookmarks } from '../context/BookmarkContext';

const GuidePage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredTopics, setFilteredTopics] = useState(guideTopics);
  const [selectedTag, setSelectedTag] = useState('totes');
  const { toggleBookmark, isBookmarked } = useBookmarks();

  const allTags = ['totes', ...new Set(guideTopics.flatMap(topic => topic.tags))];

  useEffect(() => {
    let filtered = guideTopics;

    if (searchTerm) {
      filtered = filtered.filter(topic =>
        topic.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        topic.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedTag && selectedTag !== 'totes') {
      filtered = filtered.filter(topic =>
        topic.tags.includes(selectedTag)
      );
    }

    setFilteredTopics(filtered);
  }, [searchTerm, selectedTag]);

  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold mb-2">Guia de Laravel</h1>
        <p className="text-gray-600 mb-8">
          Aprèn tots els conceptes fonamentals de Laravel amb exemples pràctics
        </p>

        <div className="mb-8 flex flex-col md:flex-row gap-4">
          <div className="relative flex-grow">
            <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Cerca temes..."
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
          {filteredTopics.map(topic => (
            <div key={topic.id} className="card group">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className={`px-3 py-1 rounded-full text-sm ${
                    topic.difficulty === 'Bàsic' ? 'bg-green-100 text-green-800' :
                    topic.difficulty === 'Mitjà' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {topic.difficulty}
                  </span>
                </div>
                <button
                  onClick={() => toggleBookmark('guides', topic.id)}
                  className="text-gray-400 hover:text-laravel-red"
                >
                  <FaBookmark className={isBookmarked('guides', topic.id) ? 'fill-current' : ''} />
                </button>
              </div>

              <h3 className="text-xl font-bold mb-3 group-hover:text-laravel-red transition">
                {topic.title}
              </h3>
              <p className="text-gray-600 mb-4">{topic.description}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {topic.tags.map(tag => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>

              <Link
                to={`/guide/${topic.id}`}
                className="text-laravel-red font-medium hover:underline inline-flex items-center"
              >
                Veure detall →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GuidePage;