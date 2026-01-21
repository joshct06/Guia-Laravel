import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import projects from '../data/projects.json';
import { FaArrowLeft, FaBookmark, FaCheck, FaCode, FaDatabase, FaServer, FaLayerGroup } from 'react-icons/fa';
import { useBookmarks } from '../context/BookmarkContext';

const ProjectDetail = () => {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const { toggleBookmark, isBookmarked } = useBookmarks();

  useEffect(() => {
    const foundProject = projects.find(p => p.id === parseInt(id));
    setProject(foundProject);
  }, [id]);

  if (!project) {
    return (
      <div className="py-8">
        <div className="container mx-auto px-4">
          <p>Projecte no trobat</p>
          <Link to="/projects" className="text-laravel-red hover:underline">
            Tornar als projectes
          </Link>
        </div>
      </div>
    );
  }

  const getIcon = (module) => {
    if (module.includes('Auth') || module.includes('Middleware')) return <FaServer className="text-blue-500" />;
    if (module.includes('Eloquent') || module.includes('Database')) return <FaDatabase className="text-green-500" />;
    if (module.includes('API') || module.includes('Resources')) return <FaCode className="text-purple-500" />;
    return <FaLayerGroup className="text-gray-500" />;
  };

  return (
    <div className="py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="mb-6">
          <Link to="/projects" className="inline-flex items-center text-laravel-red hover:underline">
            <FaArrowLeft className="mr-2" />
            Tornar als projectes
          </Link>
        </div>

        <div className="card">
          <div className="flex justify-between items-start mb-8">
            <div>
              <div className="flex items-center space-x-4 mb-4">
                <span className={`px-4 py-2 rounded-full text-lg ${
                  project.difficulty === 'Bàsic' ? 'bg-green-100 text-green-800' :
                  project.difficulty === 'Mitjà' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {project.difficulty}
                </span>
                <div className="text-gray-600">
                  <span className="font-medium">Stack: </span>
                  {project.stack.join(', ')}
                </div>
              </div>
              <h1 className="text-4xl font-bold mb-4">{project.title}</h1>
              <p className="text-xl text-gray-600 mb-6">{project.description}</p>
            </div>
            <button
              onClick={() => toggleBookmark('projects', project.id)}
              className="text-gray-400 hover:text-laravel-red text-2xl"
            >
              <FaBookmark className={isBookmarked('projects', project.id) ? 'fill-current' : ''} />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <div>
              <h2 className="text-2xl font-bold mb-4">Objectiu del projecte</h2>
              <div className="bg-laravel-light rounded-lg p-6">
                <p className="text-gray-700 text-lg">{project.objective}</p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4">Característiques principals</h2>
              <ul className="space-y-3">
                {project.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <FaCheck className="text-green-500 mt-1 mr-3 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-4">Mòduls Laravel implicats</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {project.modules.map(module => (
                <div key={module} className="border rounded-lg p-4 flex items-center">
                  <div className="mr-4 text-2xl">
                    {getIcon(module)}
                  </div>
                  <div>
                    <h3 className="font-bold">{module}</h3>
                    <p className="text-sm text-gray-600">Integrat al projecte</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-r from-laravel-red to-red-600 rounded-xl p-8 text-white">
            <h2 className="text-2xl font-bold mb-4">Com començar aquest projecte</h2>
            <ol className="space-y-4">
              <li className="flex items-center">
                <div className="w-8 h-8 flex items-center justify-center rounded-full bg-white text-laravel-red font-bold mr-4">
                  1
                </div>
                <span>Configura un nou projecte Laravel amb <code className="bg-black bg-opacity-20 px-2 py-1 rounded">composer create-project</code></span>
              </li>
              <li className="flex items-center">
                <div className="w-8 h-8 flex items-center justify-center rounded-full bg-white text-laravel-red font-bold mr-4">
                  2
                </div>
                <span>Configura la base de dades i les variables d'entorn</span>
              </li>
              <li className="flex items-center">
                <div className="w-8 h-8 flex items-center justify-center rounded-full bg-white text-laravel-red font-bold mr-4">
                  3
                </div>
                <span>Implementa els mòduls segons les necessitats del projecte</span>
              </li>
              <li className="flex items-center">
                <div className="w-8 h-8 flex items-center justify-center rounded-full bg-white text-laravel-red font-bold mr-4">
                  4
                </div>
                <span>Prova cada funcionalitat amb tests automàtics</span>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;