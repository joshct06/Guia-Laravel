import React from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Home/Hero';
import { FaBook, FaUtensils, FaProjectDiagram, FaRocket } from 'react-icons/fa';

const HomePage = () => {
  const features = [
    {
      icon: <FaBook className="text-3xl" />,
      title: 'Guia Completa',
      description: 'Aprèn els fonaments de Laravel amb explicacions detallades',
      link: '/guide',
      linkText: 'Explorar Guia'
    },
    {
      icon: <FaUtensils className="text-3xl" />,
      title: 'Receptes Pràctiques',
      description: 'Solució a problemes comuns amb codi real',
      link: '/cookbook',
      linkText: 'Veure Receptes'
    },
    {
      icon: <FaProjectDiagram className="text-3xl" />,
      title: 'Projectes Tipus',
      description: 'Exemples reals de projectes que pots desenvolupar',
      link: '/projects',
      linkText: 'Veure Projectes'
    },
    {
      icon: <FaRocket className="text-3xl" />,
      title: 'Quiz Interactiu',
      description: 'Posa a prova els teus coneixements sobre Laravel',
      link: '/quiz',
      linkText: 'Fer Quiz'
    }
  ];

  return (
    <div>
      <Hero />
      
      <section className="py-16 bg-laravel-light">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Què trobaràs aquí?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="card text-center">
                <div className="text-laravel-red mb-4 flex justify-center">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-600 mb-6">{feature.description}</p>
                <Link to={feature.link} className="btn-primary inline-block">
                  {feature.linkText}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-r from-laravel-red to-red-600 rounded-2xl p-8 text-white">
            <div className="max-w-3xl">
              <h2 className="text-3xl font-bold mb-4">Què és Laravel?</h2>
              <p className="text-lg mb-6">
                Laravel és un framework PHP elegant i modern que facilita el desenvolupament d'aplicacions web robustes.
                Amb una sintaxi expressiva i una comunitat activa, s'ha convertit en l'elecció preferida per a projectes
                de totes les mides.
              </p>
              <div className="flex flex-wrap gap-4">
                <span className="tag bg-white text-laravel-red">MVC Architecture</span>
                <span className="tag bg-white text-laravel-red">Eloquent ORM</span>
                <span className="tag bg-white text-laravel-red">Blade Templates</span>
                <span className="tag bg-white text-laravel-red">Artisan CLI</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;