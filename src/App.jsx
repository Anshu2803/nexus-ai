import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import DashboardPage from './pages/DashboardPage';
import GenericInnerPage from './pages/GenericInnerPage';
import CodeGraphPage from './pages/CodeGraphPage';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/graph" element={<CodeGraphPage />} />
            <Route path="/login" element={<DashboardPage />} />
            <Route path="/get-started" element={<DashboardPage />} />
            <Route path="/contact-sales" element={<GenericInnerPage />} />
            <Route path="/release-notes" element={<GenericInnerPage />} />
            <Route path="/explore-model" element={<GenericInnerPage />} />
            <Route path="/:pageName" element={<GenericInnerPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
