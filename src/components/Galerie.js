
import React from 'react';

function Galerie() {
  const images = [
    { id: 1, url: 'https://picsum.photos/id/1015/300/200', title: 'Paysage montagneux' },
    { id: 2, url: 'https://picsum.photos/id/104/300/200', title: 'Nature sauvage' },
    { id: 3, url: 'https://picsum.photos/id/106/300/200', title: 'Fleurs printanières' },
    { id: 4, url: 'https://picsum.photos/id/107/300/200', title: 'Herbe et ciel' },
    { id: 5, url: 'https://picsum.photos/id/116/300/200', title: 'Lac et montagnes' },
    { id: 6, url: 'https://picsum.photos/id/119/300/200', title: 'Montagne enneigée' }
  ];
  
  return (
    <div className="gallery">
      {images.map((image) => (
        <div key={image.id} className="gallery-item">
          <img src={image.url} alt={image.title} className="gallery-image" />
          <div className="gallery-caption">
            {image.title}
          </div>
        </div>
      ))}
    </div>
  );
}

export default Galerie;