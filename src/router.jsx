import React from 'react';
import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import GuidePage from './pages/GuidePage';
import GuideDetail from './pages/GuideDetail';
import CookbookPage from './pages/CookbookPage';
import RecipeDetail from './pages/RecipeDetail';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetail from './pages/ProjectDetail';
import QuizPage from './pages/QuizPage';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/guide" element={<GuidePage />} />
      <Route path="/guide/:id" element={<GuideDetail />} />
      <Route path="/cookbook" element={<CookbookPage />} />
      <Route path="/cookbook/:id" element={<RecipeDetail />} />
      <Route path="/projects" element={<ProjectsPage />} />
      <Route path="/projects/:id" element={<ProjectDetail />} />
      <Route path="/quiz" element={<QuizPage />} />
    </Routes>
  );
};

export default AppRoutes;