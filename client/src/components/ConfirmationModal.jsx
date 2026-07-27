import React, { useState } from "react";

export default function ConfirmationModal({ isOpen, onClose }) {
  // 1. Estados para los campos del formulario
  const [nombreCompleto, setNombreCompleto] = useState("");
  const [asistencia, setAsistencia] = useState("Sí, asistiré");
  const [acompanantes, setAcompanantes] = useState("Voy solo/a");
  const [mensaje, setMensaje] = useState("");

  const [cargando, setCargando] = useState(false);

  // Si el modal está cerrado, no renderiza nada
  if (!isOpen) return null;

  // 2. Función para enviar datos al Backend (Node.js/Express)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setCargando(true);

    const datos = {
      nombre_completo: nombreCompleto,
      asistencia: asistencia,
      acompanantes: acompanantes,
      mensaje: mensaje,
    };

    try {
      const res = await fetch("http://localhost:5000/api/confirmar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datos),
      });

      const respuesta = await res.json();

if (res.status === 200) {
  alert("¡Gracias por confirmar tu asistencia!");

  setNombreCompleto("");
  setAsistencia("Sí, asistiré");
  setAcompanantes("Voy solo/a");
  setMensaje("");

  if (onClose) onClose();

} else if (res.status === 409) {

  alert("Ya habías confirmado tu asistencia.");

} else {

  alert(respuesta.mensaje || "Hubo un error al guardar tu confirmación.");

}
    } catch (error) {
      console.error("Error al conectar con el servidor:", error);
      alert("No se pudo conectar con el servidor backend. Revisa que Node.js esté corriendo.");
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="modal-overlay" style={{
      position: "fixed",
      top: 0,
      left: 0,
      width: "100vw",
      height: "100vh",
      backgroundColor: "rgba(0, 0, 0, 0.5)",
      backdropFilter: "blur(2px)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 1000,
      padding: "15px"
    }}>
      <div className="modal-content" style={{
        backgroundColor: "#ffffff",
        width: "100%",
        maxWidth: "440px",
        borderRadius: "20px",
        padding: "30px 25px 25px",
        position: "relative",
        boxShadow: "0 15px 35px rgba(0,0,0,0.25)",
        fontFamily: "Georgia, serif"
      }}>
        {/* Botón Cerrar (X) */}
        <button 
          onClick={onClose}
          style={{
            position: "absolute",
            top: "15px",
            right: "18px",
            border: "none",
            background: "transparent",
            fontSize: "1.3rem",
            cursor: "pointer",
            color: "#999"
          }}
        >
          ✕
        </button>

        <h2 style={{ color: "#d9383a", textAlign: "center", fontSize: "1.8rem", margin: "0 0 4px 0" }}>
          Confirmar Asistencia
        </h2>
        <p style={{
          fontFamily: "sans-serif",
          textAlign: "center",
          fontSize: "0.7rem",
          color: "#c29b38",
          fontWeight: "800",
          letterSpacing: "1.2px",
          textTransform: "uppercase",
          margin: "0 0 20px 0"
        }}>
          ACOMPÁÑANOS A CELEBRAR LOS 15 AÑOS DE SARA
        </p>

        {/* FORMULARIO */}
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          
          {/* Nombre Completo */}
          <div>
            <label style={{ display: "block", fontSize: "0.8rem", fontWeight: "bold", marginBottom: "5px" }}>
              Nombre Completo *
            </label>
            <input 
              type="text" 
              required
              placeholder="Tu nombre y apellido"
              value={nombreCompleto}
              onChange={(e) => setNombreCompleto(e.target.value)}
              style={{
                width: "100%",
                padding: "10px 12px",
                border: "1px solid #e0e0e0",
                borderRadius: "8px",
                fontSize: "0.9rem",
                outline: "none"
              }}
            />
          </div>

          {/* Asistencia */}
          <div>
            <label style={{ display: "block", fontSize: "0.8rem", fontWeight: "bold", marginBottom: "5px" }}>
              ¿Asistirás al evento? *
            </label>
            <div style={{ display: "flex", gap: "10px" }}>
              <button
                type="button"
                onClick={() => setAsistencia("Sí, asistiré")}
                style={{
                  flex: 1,
                  padding: "10px",
                  borderRadius: "8px",
                  border: asistencia === "Sí, asistiré" ? "1.5px solid #d9383a" : "1px solid #e0e0e0",
                  color: asistencia === "Sí, asistiré" ? "#d9383a" : "#666",
                  backgroundColor: asistencia === "Sí, asistiré" ? "#fff5f5" : "#fff",
                  fontSize: "0.85rem",
                  fontWeight: "bold",
                  cursor: "pointer"
                }}
              >
                Sí, asistiré
              </button>
              <button
                type="button"
                onClick={() => setAsistencia("No podré asistir")}
                style={{
                  flex: 1,
                  padding: "10px",
                  borderRadius: "8px",
                  border: asistencia === "No podré asistir" ? "1.5px solid #d9383a" : "1px solid #e0e0e0",
                  color: asistencia === "No podré asistir" ? "#d9383a" : "#666",
                  backgroundColor: asistencia === "No podré asistir" ? "#fff5f5" : "#fff",
                  fontSize: "0.85rem",
                  fontWeight: "bold",
                  cursor: "pointer"
                }}
              >
                No podré asistir
              </button>
            </div>
          </div>

          {/* Acompañantes */}
          <div>
            <label style={{ display: "block", fontSize: "0.8rem", fontWeight: "bold", marginBottom: "5px" }}>
              Acompañantes adicionales
            </label>
            <select
              value={acompanantes}
              onChange={(e) => setAcompanantes(e.target.value)}
              style={{
                width: "100%",
                padding: "10px 12px",
                border: "1px solid #e0e0e0",
                borderRadius: "8px",
                fontSize: "0.9rem",
                outline: "none",
                backgroundColor: "#fff"
              }}
            >
              <option value="Voy solo/a">Voy solo/a</option>
              <option value="+1 Acompañante">+1 Acompañante</option>
              <option value="+2 Acompañantes">+2 Acompañantes</option>
              <option value="+3 Acompañantes">+3 Acompañantes</option>
            </select>
          </div>

          {/* Mensaje */}
          <div>
            <label style={{ display: "block", fontSize: "0.8rem", fontWeight: "bold", marginBottom: "5px" }}>
              Mensaje para la Quinceañera
            </label>
            <textarea
              rows="3"
              placeholder="Escribe unas palabras para Sara..."
              value={mensaje}
              onChange={(e) => setMensaje(e.target.value)}
              style={{
                width: "100%",
                padding: "10px 12px",
                border: "1px solid #e0e0e0",
                borderRadius: "8px",
                fontSize: "0.85rem",
                outline: "none",
                resize: "none"
              }}
            ></textarea>
          </div>

          {/* Botón Enviar */}
          <button
            type="submit"
            disabled={cargando}
            style={{
              width: "100%",
              padding: "12px",
              backgroundColor: "#d9383a",
              color: "#fff",
              border: "none",
              borderRadius: "10px",
              fontSize: "0.95rem",
              fontWeight: "bold",
              cursor: "pointer",
              marginTop: "8px",
              opacity: cargando ? 0.7 : 1
            }}
          >
            {cargando ? "Enviando..." : "Enviar Confirmación"}
          </button>
        </form>
      </div>
    </div>
  );
}