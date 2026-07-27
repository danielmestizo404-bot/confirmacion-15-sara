import { useState } from "react";
import "./Welcome.css";

function Welcome({ onEnter }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleEnter = () => {
    setIsOpen(true);
    if (onEnter) onEnter();
  };

  if (isOpen) return null;

  return (
    <div className="welcome">
      <div className="welcome-card">
        <h1>15</h1>
        <h2>Sara</h2>
        <p>Has sido parte fundamental de mi vida y quiero celebrar este día tan especial contigo.</p>
        <button onClick={handleEnter}>
          ✉️ Abrir Asistencia
        </button>
      </div>
    </div>
  );
}

export default Welcome;