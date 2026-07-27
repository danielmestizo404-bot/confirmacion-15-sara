import "./EventDetails.css";

function EventDetails() {
  const abrirMapa = () => {
    window.open(
      "https://maps.app.goo.gl/SgrxNmkddhy1X6oY9?g_st=aw",
      "_blank"
    );
  };

  return (
    <section className="details">
      <h2 className="details-title">Detalles del Evento</h2>

      <div className="details-grid">
        {/* Tarjeta Fecha */}
        <div className="detail-card">
          <div className="card-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
          </div>
          <h3>Fecha</h3>
          <p>Sábado 1 de Agosto de 2026</p>
        </div>

        {/* Tarjeta Hora */}
        <div className="detail-card">
          <div className="card-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
          </div>
          <h3>Hora</h3>
          <p>8:00 PM</p>
        </div>

        {/* Tarjeta Lugar */}
        <div className="detail-card clickable" onClick={abrirMapa}>
          <div className="card-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
              <circle cx="12" cy="10" r="3"></circle>
            </svg>
          </div>
          <h3>Lugar</h3>
          <p className="link-map">Finca Amador</p>
          <small>Haz clic para abrir Google Maps</small>
        </div>

        {/* Tarjeta Vestimenta */}
        <div className="detail-card">
          <div className="card-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.38 3.46L16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10a2 2 0 0 0 2 2 h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"></path>
            </svg>
          </div>
          <h3>Código de Vestimenta</h3>
          <p>Se reserva el color rojo.</p>
        </div>
      </div>
    </section>
  );
}

export default EventDetails;