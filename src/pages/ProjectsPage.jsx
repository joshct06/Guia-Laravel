import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import projects from '../data/projects.json';
import { FaSearch, FaFilter, FaBookmark, FaCode, FaDatabase, FaServer } from 'react-icons/fa';
import { useBookmarks } from '../context/BookmarkContext';

const ProjectsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredProjects, setFilteredProjects] = useState(projects);
  const [selectedDifficulty, setSelectedDifficulty] = useState('totes');
  const { toggleBookmark, isBookmarked } = useBookmarks();

  const difficulties = ['totes', 'Bàsic', 'Mitjà', 'Avançat'];

  useEffect(() => {
    let filtered = projects;

    if (searchTerm) {
      filtered = filtered.filter(project =>
        project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedDifficulty && selectedDifficulty !== 'totes') {
      filtered = filtered.filter(project =>
        project.difficulty === selectedDifficulty
      );
    }

    setFilteredProjects(filtered);
  }, [searchTerm, selectedDifficulty]);

  const getIcon = (module) => {
    if (module.includes('Auth') || module.includes('Middleware')) return <FaServer className="text-blue-500" />;
    if (module.includes('Eloquent') || module.includes('Database')) return <FaDatabase className="text-green-500" />;
    return <FaCode className="text-gray-500" />;
  };

  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold mb-2">Projectes Tipus</h1>
        <p className="text-gray-600 mb-8">
          Projectes reals que pots desenvolupar amb Laravel
        </p>

        <div className="mb-8 flex flex-col md:flex-row gap-4">
          <div className="relative flex-grow">
            <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Cerca projectes..."
              className="w-full pl-12 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-laravel-red"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {difficulties.map(difficulty => (
              <button
                key={difficulty}
                onClick={() => setSelectedDifficulty(difficulty)}
                className={`px-4 py-2 rounded-full ${selectedDifficulty === difficulty ? 'bg-laravel-red text-white' : 'bg-gray-200 text-gray-700'}`}
              >
                {difficulty}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredProjects.map(project => (
            <div key={project.id} className="card group">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className={`px-3 py-1 rounded-full text-sm ${
                    project.difficulty === 'Bàsic' ? 'bg-green-100 text-green-800' :
                    project.difficulty === 'Mitjà' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {project.difficulty}
                  </span>
                </div>
                <button
                  onClick={() => toggleBookmark('projects', project.id)}
                  className="text-gray-400 hover:text-laravel-red"
                >
                  <FaBookmark className={isBookmarked('projects', project.id) ? 'fill-current' : ''} />
                </button>
              </div>

              <h3 className="text-2xl font-bold mb-3 group-hover:text-laravel-red transition">
                {project.title}
              </h3>
              <p className="text-gray-600 mb-6">{project.description}</p>

              <div className="mb-6">
                <h4 className="font-bold mb-2">Objectiu:</h4>
                <p className="text-gray-700 mb-4">{project.objective}</p>
              </div>

              <div className="mb-6">
                <h4 className="font-bold mb-2">Mòduls Laravel:</h4>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.modules.map(module => (
                    <span key={module} className="tag flex items-center">
                      {getIcon(module)}
                      <span className="ml-2">{module}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <h4 className="font-bold mb-2">Stack tecnològic:</h4>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map(tech => (
                    <span key={tech} className="px-3 py-1 bg-gray-100 rounded-full text-sm">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex justify-between items-center mt-6">
                <div>
                  <h4 className="font-bold mb-2">Característiques:</h4>
                  <ul className="text-sm text-gray-600">
                    {project.features.slice(0, 3).map((feature, idx) => (
                      <li key={idx} className="mb-1">• {feature}</li>
                    ))}
                  </ul>
                </div>
                <Link
                  to={`/projects/${project.id}`}
                  className="btn-primary"
                >
                  Veure detall
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectsPage;