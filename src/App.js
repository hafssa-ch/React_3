import React, { useState } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import './App.css';
import Accueil from './components/Accueil';
import Apropos from './components/Apropos';
import Contact from './components/Contact';
import Connexion from './components/Connexion';

function App() {
  const location = useLocation();
  
  return (
    <div className="app">
      <header className="app-header">
        <h1>✨ Mon Application React</h1>
        <p>Navigation, rendu conditionnel et médias</p>
      </header>
      
      <nav className="navbar">
        <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>
          🏠 Accueil
        </Link>
        <Link to="/apropos" className={`nav-link ${location.pathname === '/apropos' ? 'active' : ''}`}>
          📖 À propos
        </Link>
        <Link to="/contact" className={`nav-link ${location.pathname === '/contact' ? 'active' : ''}`}>
          📧 Contact
        </Link>
      </nav>
      
      <div className="main-content">
        <Connexion />
        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route path="/apropos" element={<Apropos />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;