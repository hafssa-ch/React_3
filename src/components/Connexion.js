
import React, { useState } from 'react';

function Connexion() {
  const [connecte, setConnecte] = useState(false);
  const [userName, setUserName] = useState('');
  
  const handleLogin = () => {
    setConnecte(true);
    setUserName('Utilisateur');
  };
  
  const handleLogout = () => {
    setConnecte(false);
    setUserName('');
  };
  
  return (
    <div className="card" style={{ background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h3>🔐 État de connexion</h3>
          <div className={`status-badge ${connecte ? 'status-connected' : 'status-disconnected'}`}>
            {connecte ? '✅ Connecté' : '❌ Déconnecté'}
          </div>
          {connecte && <p style={{ marginTop: '10px' }}>Bienvenue, {userName} !</p>}
        </div>
        <div>
          {!connecte ? (
            <button className="btn btn-success" onClick={handleLogin}>
              🔓 Se connecter
            </button>
          ) : (
            <button className="btn btn-danger" onClick={handleLogout}>
              🔒 Se déconnecter
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default Connexion;