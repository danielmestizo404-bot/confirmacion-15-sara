import { useState, useRef, useEffect } from "react";
import "./MusicPlayer.css";

import cancion from "../assets/music/cancion.mp3";

function MusicPlayer({ autoPlayTrigger }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    if (autoPlayTrigger && audioRef.current) {
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch((err) => {
          console.log("El navegador bloqueó la reproducción automática:", err);
        });
    }
  }, [autoPlayTrigger]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch((err) => {
          console.log("Error al reproducir audio:", err);
        });
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="music-player-container">
      <audio
        ref={audioRef}
        src={cancion}
        loop
        preload="auto"
      />
      <button
        className={`music-btn ${isPlaying ? "playing" : ""}`}
        onClick={togglePlay}
        title={isPlaying ? "Pausar música" : "Reproducir música"}
      >
        <span className="music-icon">{isPlaying ? "🎵" : "🔇"}</span>
        <span className="music-text">{isPlaying ? "Pausar" : "Música"}</span>
      </button>
    </div>
  );
}

export default MusicPlayer;