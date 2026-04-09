
import React from 'react';

function Logo() {
  // Utilisation d'une image placeholder (remplacez par votre propre image)
  const logoUrl = 'https://via.placeholder.com/150x150/667eea/ffffff?text=React+Logo';
  
  return (
    <div style={{ textAlign: 'center', margin: '20px 0' }}>
      <img 
        src={logoUrl} 
        alt="Logo du site" 
        style={{
          width: '150px',
          height: '150px',
          borderRadius: '50%',
          boxShadow: '0 5px 15px rgba(0,0,0,0.2)',
          transition: 'transform 0.3s ease'
        }}
        onMouseEnter={(e) => e.target.style.transform = 'scale(1.1)'}
        onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
      />
    </div>
  );
}

export default Logo;