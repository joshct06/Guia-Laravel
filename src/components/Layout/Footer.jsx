import React from 'react';
import { FaGithub, FaHeart, FaEnvelope } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Footer = () => {
  const footerLinks = [
    { path: '/guide', label: 'Guia' },
    { path: '/cookbook', label: 'Receptes' },
    { path: '/projects', label: 'Projectes' },
    { path: '/quiz', label: 'Quiz' },
  ];

  return (
    <footer className="bg-laravel-dark text-white py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">Laravel Guide</h3>
            <p className="text-gray-400 mb-4">
              Guia completa de Laravel en català per a estudiants d'ASIX
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://github.com/joshct06" 
                target="_blank" 
                rel="noopener noreferrer nofollow"
                className="text-gray-400 hover:text-white transition transform hover:scale-110"
                title="Visita el meu GitHub"
              >
                <FaGithub className="text-2xl" />
              </a>
              <a 
                href="mailto:correu@centre.edu" 
                className="text-gray-400 hover:text-white transition transform hover:scale-110"
                title="Contacta per email"
              >
                <FaEnvelope className="text-2xl" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Enllaços ràpids</h4>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.path}>
                  <Link 
                    to={link.path} 
                    className="text-gray-400 hover:text-white transition hover:pl-2 block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Sobre el projecte</h4>
            <p className="text-gray-400 mb-4">
              Projecte d'aprenentatge per a la unitat 5-6 de Frontend Programming del cicle 
              <span className="text-laravel-red font-semibold"> ASIX - Implantació d'Aplicacions Web</span>.
            </p>
            <p className="flex items-center text-sm text-gray-400">
              <FaHeart className="text-red-500 mr-2 animate-pulse" />
              Desenvolupat amb dedicació per l'aprenentatge
            </p>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 mb-4 md:mb-0">
              © 2024 Projecte d'Aprenentatge - 2n ASIX
            </p>
            
            <div className="flex items-center space-x-2">
              <span className="text-gray-400">GitHub:</span>
              <a 
                href="https://github.com/joshct06" 
                target="_blank" 
                rel="noopener noreferrer nofollow"
                className="text-laravel-red hover:text-red-400 font-medium flex items-center space-x-1 transition"
              >
                <FaGithub />
                <span>joshct06</span>
              </a>
            </div>
            
            <p className="text-gray-400 mt-4 md:mt-0">
              Estudiant: <span className="text-white">Josh</span>
            </p>
          </div>
          
          <div className="mt-4 text-gray-500 text-sm">
            <p>Aquest projecte forma part de l'avaluació de Frontend Programming</p>
            <p className="mt-1">Tots els drets reservats - Ús educacional</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;