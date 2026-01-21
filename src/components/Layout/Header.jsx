import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaLaravel, FaBook, FaUtensils, FaProjectDiagram, FaQuestionCircle } from 'react-icons/fa';

const Header = () => {
  const location = useLocation();
  
  const navItems = [
    { path: '/', label: 'Inici', icon: <FaLaravel /> },
    { path: '/guide', label: 'Guia', icon: <FaBook /> },
    { path: '/cookbook', label: 'Receptes', icon: <FaUtensils /> },
    { path: '/projects', label: 'Projectes', icon: <FaProjectDiagram /> },
    { path: '/quiz', label: 'Quiz', icon: <FaQuestionCircle /> },
  ];

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <FaLaravel className="text-3xl text-laravel-red" />
            <span className="text-2xl font-bold text-gray-900">Laravel Guide</span>
          </Link>
          
          <nav className="hidden md:flex space-x-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition duration-200 ${
                  isActive(item.path)
                    ? 'bg-laravel-red text-white'
                    : 'hover:bg-laravel-light text-gray-700'
                }`}
              >
                {item.icon}
                <span className="font-medium">{item.label}</span>
              </Link>
            ))}
          </nav>

          <button className="md:hidden p-2 rounded-lg hover:bg-gray-100">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;