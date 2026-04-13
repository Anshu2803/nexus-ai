import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import { GlobalMorphingCursor } from './components/ui/global-morphing-cursor';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import DashboardPage from './pages/DashboardPage';
import GenericInnerPage from './pages/GenericInnerPage';

const App: React.FC = () => {
  return (
    <Router>
      <div className="app-container min-h-screen bg-bg-primary">
        <Navbar />
        <GlobalMorphingCursor />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/chapter-1" element={<GenericInnerPage />} />
            <Route path="/chapter-2" element={<GenericInnerPage />} />
            <Route path="/chapter-3" element={<GenericInnerPage />} />
            <Route path="/epilogue" element={<DashboardPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/login" element={<DashboardPage />} />
            <Route path="/get-started" element={<DashboardPage />} />
            <Route path="/:pageName" element={<GenericInnerPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;

