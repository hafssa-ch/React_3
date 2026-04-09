
import React from 'react';

function Apropos() {
  return (
    <div className="card">
      <h2>📖 À propos de cette application</h2>
      <p>Cette application a été créée dans le cadre d'un TP sur React.</p>
      
      <h3>🎯 Fonctionnalités implémentées :</h3>
      <ul className="task-list">
        <li className="task-item">✅ Navigation avec React Router</li>
        <li className="task-item">✅ Rendu conditionnel avec useState</li>
        <li className="task-item">✅ Listes dynamiques avec map()</li>
        <li className="task-item">✅ Intégration d'images et médias</li>
        <li className="task-item">✅ Styles CSS modernes et responsives</li>
      </ul>
      
      <h3>🛠️ Technologies utilisées :</h3>
      <ul className="task-list">
        <li className="task-item">⚛️ React 18</li>
        <li className="task-item">🚀 React Router DOM v6</li>
        <li className="task-item">🎨 CSS3 avec animations</li>
        <li className="task-item">📱 Design responsive</li>
      </ul>
    </div>
  );
}

export default Apropos;