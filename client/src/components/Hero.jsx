import { useState } from "react";
import "./Hero.css";
import sara from "../assets/images/sara1.jpeg";
import Countdown from "./Countdown";
import ConfirmationModal from "./ConfirmationModal";

function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section className="hero">
      <div className="hero-card">
        <img
          src={sara}
          alt="Sara"
          className="hero-image"
        />

        <h4 className="hero-subtitle">
          MIS 15 AÑOS
        </h4>

        <h1 className="hero-title">
          Sara
        </h1>

        <p className="hero-message">
          Con la bendición de Dios y el amor de mi familia,
          quiero compartir contigo este momento tan especial.
        </p>

        <Countdown />

        <button 
          className="hero-button"
          onClick={() => setIsModalOpen(true)}
        >
          Confirmar asistencia
        </button>
      </div>

      {/* Ventana modal del formulario */}
      <ConfirmationModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </section>
  );
}

export default Hero;