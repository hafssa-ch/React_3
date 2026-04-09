
import React, { useRef, useState } from 'react';

function LecteurAudio() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  
  // Utilisation d'un fichier audio exemple (remplacez par votre propre audio)
  const audioUrl = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3';
  
  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };
  
  return (
    <div className="audio-player">
      <audio ref={audioRef} src={audioUrl} />
      <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
        <button className="btn btn-primary" onClick={togglePlay}>
          {isPlaying ? '⏸️ Pause' : '▶️ Lecture'}
        </button>
        <span>🎵 Musique de démonstration</span>
      </div>
    </div>
  );
}

export default LecteurAudio;