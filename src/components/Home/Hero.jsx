import React from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaStar, FaUsers, FaCode } from 'react-icons/fa';

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-laravel-light to-white py-20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center">
          <div className="lg:w-1/2 mb-12 lg:mb-0">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Aprèn <span className="text-laravel-red">Laravel</span> de manera pràctica
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Guia completa en català amb exemples reals, receptes pràctiques i projectes tipus per a desenvolupadors ASIX.
            </p>
            
            <div className="flex flex-wrap gap-4 mb-8">
              <div className="flex items-center space-x-2">
                <FaStar className="text-yellow-500" />
                <span className="font-semibold">Exemples reals</span>
              </div>
              <div className="flex items-center space-x-2">
                <FaUsers className="text-blue-500" />
                <span className="font-semibold">En català</span>
              </div>
              <div className="flex items-center space-x-2">
                <FaCode className="text-green-500" />
                <span className="font-semibold">Codi funcional</span>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/guide" className="btn-primary flex items-center justify-center space-x-2">
                <span>Començar a aprendre</span>
                <FaArrowRight />
              </Link>
              <Link to="/projects" className="btn-secondary">
                Veure projectes
              </Link>
            </div>
          </div>
          
          <div className="lg:w-1/2">
            <div className="relative">
              <div className="bg-laravel-red rounded-2xl p-8 text-white transform rotate-3">
                <pre className="text-sm overflow-x-auto">
{`<?php

Route::get('/welcome', function () {
    return view('welcome', [
        'message' => 'Benvingut a Laravel!'
    ]);
});

// ORM Eloquent
$user = User::find(1);
$posts = $user->posts()
    ->where('active', true)
    ->orderBy('created_at', 'desc')
    ->get();

// Blade Template
@extends('layouts.app')

@section('content')
    <h1>{{ $title }}</h1>
    @foreach($items as $item)
        <p>{{ $item->name }}</p>
    @endforeach
@endsection`}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;