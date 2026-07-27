import React, { useState } from "react";
import { supabase } from "../supabase";

export default function ConfirmationModal({ isOpen, onClose }) {

  const [nombreCompleto, setNombreCompleto] = useState("");
  const [asistencia, setAsistencia] = useState("Sí, asistiré");
  const [acompanantes, setAcompanantes] = useState("Voy solo/a");
  const [mensaje, setMensaje] = useState("");

  const [cargando, setCargando] = useState(false);

  if (!isOpen) return null;


  const handleSubmit = async (e) => {
    e.preventDefault();
    setCargando(true);

    try {

      const { error } = await supabase
        .from("confirmaciones")
        .insert([
          {
            nombre_completo: nombreCompleto,
            asistencia: asistencia,
            acompanantes: acompanantes,
            mensaje: mensaje
          }
        ]);


      if (error) {
        console.error(error);
        alert("Error al guardar la confirmación");
        return;
      }


      alert("¡Gracias por confirmar tu asistencia!");


      setNombreCompleto("");
      setAsistencia("Sí, asistiré");
      setAcompanantes("Voy solo/a");
      setMensaje("");

      if(onClose){
        onClose();
      }


    } catch(error){

      console.error(
        "Error inesperado:",
        error
      );

      alert(
        "No se pudo guardar la confirmación"
      );

    } finally {

      setCargando(false);

    }
  };


  return (
    <div
      className="modal-overlay"
      style={{
        position:"fixed",
        top:0,
        left:0,
        width:"100vw",
        height:"100vh",
        backgroundColor:"rgba(0,0,0,0.5)",
        display:"flex",
        justifyContent:"center",
        alignItems:"center",
        zIndex:1000,
        padding:"15px"
      }}
    >

      <div
        style={{
          background:"#fff",
          width:"100%",
          maxWidth:"440px",
          borderRadius:"20px",
          padding:"30px"
        }}
      >

        <button
          onClick={onClose}
          style={{
            float:"right",
            border:"none",
            background:"transparent",
            cursor:"pointer"
          }}
        >
          ✕
        </button>


        <h2 style={{
          textAlign:"center",
          color:"#d9383a"
        }}>
          Confirmar Asistencia
        </h2>


        <form
          onSubmit={handleSubmit}
          style={{
            display:"flex",
            flexDirection:"column",
            gap:"14px"
          }}
        >

          <input
            required
            placeholder="Nombre completo"
            value={nombreCompleto}
            onChange={(e)=>setNombreCompleto(e.target.value)}
          />


          <select
            value={asistencia}
            onChange={(e)=>setAsistencia(e.target.value)}
          >
            <option>
              Sí, asistiré
            </option>

            <option>
              No podré asistir
            </option>

          </select>


          <select
            value={acompanantes}
            onChange={(e)=>setAcompanantes(e.target.value)}
          >

            <option>
              Voy solo/a
            </option>

            <option>
              +1 Acompañante
            </option>

            <option>
              +2 Acompañantes
            </option>

            <option>
              +3 Acompañantes
            </option>

          </select>


          <textarea
            rows="3"
            placeholder="Escribe unas palabras para Sara..."
            value={mensaje}
            onChange={(e)=>setMensaje(e.target.value)}
          />


          <button
            type="submit"
            disabled={cargando}
            style={{
              background:"#d9383a",
              color:"white",
              border:"none",
              padding:"12px",
              borderRadius:"10px",
              cursor:"pointer"
            }}
          >
            {
              cargando
              ? "Enviando..."
              : "Enviar Confirmación"
            }

          </button>


        </form>

      </div>

    </div>
  );
}