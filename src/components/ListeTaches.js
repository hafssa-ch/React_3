
import React, { useState } from 'react';

function ListeTaches() {
  const [taches, setTaches] = useState([
    { id: 1, titre: "Apprendre React", completed: false },
    { id: 2, titre: "Créer une application", completed: false },
    { id: 3, titre: "Tester le code", completed: false },
    { id: 4, titre: "Déployer l'application", completed: false }
  ]);
  
  const [nouvelleTache, setNouvelleTache] = useState('');
  
  const ajouterTache = () => {
    if (nouvelleTache.trim()) {
      setTaches([
        ...taches,
        { id: Date.now(), titre: nouvelleTache, completed: false }
      ]);
      setNouvelleTache('');
    }
  };
  
  const toggleTache = (id) => {
    setTaches(taches.map(tache =>
      tache.id === id ? { ...tache, completed: !tache.completed } : tache
    ));
  };
  
  const supprimerTache = (id) => {
    setTaches(taches.filter(tache => tache.id !== id));
  };
  
  return (
    <div>
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <input
          type="text"
          value={nouvelleTache}
          onChange={(e) => setNouvelleTache(e.target.value)}
          placeholder="Ajouter une nouvelle tâche..."
          style={{
            flex: 1,
            padding: '10px',
            border: '2px solid #e0e0e0',
            borderRadius: '8px',
            fontSize: '1rem'
          }}
          onKeyPress={(e) => e.key === 'Enter' && ajouterTache()}
        />
        <button className="btn btn-primary" onClick={ajouterTache}>
          ➕ Ajouter
        </button>
      </div>
      
      <ul className="task-list">
        {taches.map((tache) => (
          <li key={tache.id} className="task-item">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <input
                  type="checkbox"
                  checked={tache.completed}
                  onChange={() => toggleTache(tache.id)}
                  style={{ width: '20px', height: '20px', cursor: 'pointer' }}
                />
                <span style={{
                  textDecoration: tache.completed ? 'line-through' : 'none',
                  color: tache.completed ? '#999' : '#333'
                }}>
                  {tache.titre}
                </span>
              </div>
              <button
                onClick={() => supprimerTache(tache.id)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#dc3545',
                  cursor: 'pointer',
                  fontSize: '1.2rem'
                }}
              >
                🗑️
              </button>
            </div>
          </li>
        ))}
      </ul>
      
      {taches.length === 0 && (
        <p style={{ textAlign: 'center', color: '#999', padding: '20px' }}>
          Aucune tâche pour le moment. Ajoutez-en une !
        </p>
      )}
    </div>
  );
}

export default ListeTaches;