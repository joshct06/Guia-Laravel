import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import guideTopics from '../data/guideTopics.json';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { atomDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { FaArrowLeft, FaBookmark, FaCode, FaTag } from 'react-icons/fa';
import { useBookmarks } from '../context/BookmarkContext';

const GuideDetail = () => {
  const { id } = useParams();
  const [topic, setTopic] = useState(null);
  const { toggleBookmark, isBookmarked } = useBookmarks();

  useEffect(() => {
    const foundTopic = guideTopics.find(t => t.id === parseInt(id));
    setTopic(foundTopic);
  }, [id]);

  if (!topic) {
    return (
      <div className="py-8">
        <div className="container mx-auto px-4">
          <p>Tema no trobat</p>
          <Link to="/guide" className="text-laravel-red hover:underline">
            Tornar a la guia
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-6">
          <Link to="/guide" className="inline-flex items-center text-laravel-red hover:underline">
            <FaArrowLeft className="mr-2" />
            Tornar a la guia
          </Link>
        </div>

        <div className="card">
          <div className="flex justify-between items-start mb-6">
            <div>
              <div className="flex items-center space-x-4 mb-2">
                <span className={`px-3 py-1 rounded-full ${
                  topic.difficulty === 'Bàsic' ? 'bg-green-100 text-green-800' :
                  topic.difficulty === 'Mitjà' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {topic.difficulty}
                </span>
                <div className="flex items-center text-gray-600">
                  <FaTag className="mr-2" />
                  {topic.slug}
                </div>
              </div>
              <h1 className="text-3xl font-bold mb-4">{topic.title}</h1>
              <p className="text-xl text-gray-600 mb-6">{topic.description}</p>
            </div>
            <button
              onClick={() => toggleBookmark('guides', topic.id)}
              className="text-gray-400 hover:text-laravel-red text-2xl"
            >
              <FaBookmark className={isBookmarked('guides', topic.id) ? 'fill-current' : ''} />
            </button>
          </div>

          <div className="flex flex-wrap gap-2 mb-8">
            {topic.tags.map(tag => (
              <span key={tag} className="tag">{tag}</span>
            ))}
          </div>

          <div className="prose prose-lg max-w-none mb-8">
            <p className="text-gray-700 whitespace-pre-line">{topic.content}</p>
          </div>

          {topic.examples && topic.examples.length > 0 && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4 flex items-center">
                <FaCode className="mr-3" />
                Exemples de codi
              </h2>
              <div className="space-y-4">
                {topic.examples.map((example, index) => (
                  <div key={index}>
                    <SyntaxHighlighter language="php" style={atomDark} className="rounded-lg">
                      {example}
                    </SyntaxHighlighter>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="bg-laravel-light rounded-lg p-6">
            <h3 className="text-xl font-bold mb-3">Resum</h3>
            <p className="text-gray-700">
              Aquest tema cobreix els conceptes clau de {topic.title} a Laravel.
              És un concepte {topic.difficulty.toLowerCase()} que s'utilitza en la majoria
              de projectes Laravel. Assegura't de practicar amb els exemples proporcionats.
            </p>
          </div>

          <div className="mt-8 pt-8 border-t">
            <h3 className="text-xl font-bold mb-4">Temes relacionats</h3>
            <div className="flex flex-wrap gap-2">
              {guideTopics
                .filter(t => t.id !== topic.id)
                .slice(0, 3)
                .map(relatedTopic => (
                  <Link
                    key={relatedTopic.id}
                    to={`/guide/${relatedTopic.id}`}
                    className="px-4 py-2 bg-gray-100 hover:bg-laravel-light rounded-lg"
                  >
                    {relatedTopic.title}
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GuideDetail;