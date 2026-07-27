import { useState } from "react";

// Componentes del Módulo 1
import Welcome from "../components/Welcome";
import Hero from "../components/Hero";
import Story from "../components/Story";
import EventDetails from "../components/EventDetails";
import Location from "../components/Location";
import MusicPlayer from "../components/MusicPlayer";

function Home() {
  const [startMusic, setStartMusic] = useState(false);

  return (
    <>
      {/* Overlay de bienvenida que activa la música al ingresar */}
      <Welcome onEnter={() => setStartMusic(true)} />

      {/* Reproductor de música flotante */}
      <MusicPlayer autoPlayTrigger={startMusic} />

      {/* Secciones principales */}
      <main>
        <Hero />
        <Story />
        <EventDetails />
        <Location />
      </main>
    </>
  );
}

export default Home;