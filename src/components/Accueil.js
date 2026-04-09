
import React from 'react';
import ListeTaches from './ListeTaches';
import Logo from './Logo';
import LecteurAudio from './LecteurAudio';
import Galerie from './Galerie';
import Notifications from './Notifications';

function Accueil() {
  return (
    <div>
      <div className="card">
        <h2>🎯 Bienvenue sur votre tableau de bord</h2>
        <p>Découvrez toutes les fonctionnalités interactives de notre application.</p>
      </div>
      
      <Notifications />
      
      <div className="card">
        <h2>📋 Mes tâches</h2>
        <ListeTaches />
      </div>
      
      <div className="card">
        <h2>🎵 Lecteur audio</h2>
        <LecteurAudio />
      </div>
      
      <div className="card">
        <h2>🖼️ Galerie d'images</h2>
        <Logo />
        <Galerie />
      </div>
    </div>
  );
}

export default Accueil;