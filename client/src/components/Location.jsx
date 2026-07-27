import "./Location.css";

function Location() {
  const abrirMapa = () => {
    window.open(
      "https://maps.app.goo.gl/SgrxNmkddhy1X6oY9?g_st=aw",
      "_blank"
    );
  };

  return (
    <section className="location">
      <h2 className="location-title">Ubicación</h2>

      <p className="location-subtitle">
        La celebración se realizará en la <strong>Finca Amador</strong>.
      </p>

      <p className="location-message">
        Te esperamos para compartir una noche llena de alegría, baile y muchas
        sorpresas.
      </p>

      <button className="location-btn" onClick={abrirMapa}>
        <svg
          className="btn-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z"></path>
          <circle cx="12" cy="10" r="3"></circle>
        </svg>
        Cómo llegar
      </button>
    </section>
  );
}

export default Location;