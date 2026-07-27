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

    const { error } = await supabase
      .from("confirmaciones")
      .insert([
        {
          nombre_completo: nombreCompleto,
          asistencia,
          acompanantes,
          mensaje
        }
      ]);


    if (error) {
      console.error("ERROR SUPABASE:", error);
      alert(error.message);
      setCargando(false);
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

    setCargando(false);
  };


  return (
    <div
      style={{
        position:"fixed",
        top:0,
        left:0,
        width:"100%",
        height:"100%",
        background:"rgba(0,0,0,0.5)",
        backdropFilter:"blur(3px)",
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
          borderRadius:"22px",
          padding:"30px 25px",
          boxShadow:"0 15px 40px rgba(0,0,0,.25)",
          fontFamily:"Georgia, serif",
          position:"relative"
        }}
      >

        <button
          onClick={onClose}
          style={{
            position:"absolute",
            right:"18px",
            top:"15px",
            border:"none",
            background:"transparent",
            fontSize:"22px",
            cursor:"pointer",
            color:"#999"
          }}
        >
          ✕
        </button>


        <h2
          style={{
            textAlign:"center",
            color:"#d9383a",
            marginBottom:"5px",
            fontSize:"28px"
          }}
        >
          Confirmar Asistencia
        </h2>


        <p
          style={{
            textAlign:"center",
            color:"#c29b38",
            fontSize:"12px",
            fontWeight:"bold",
            letterSpacing:"1px",
            marginBottom:"25px"
          }}
        >
          ACOMPAÑANOS A CELEBRAR LOS 15 AÑOS DE SARA
        </p>


        <form
          onSubmit={handleSubmit}
          style={{
            display:"flex",
            flexDirection:"column",
            gap:"15px"
          }}
        >


          <label style={{fontWeight:"bold"}}>
            Nombre Completo *
          </label>

          <input
            required
            placeholder="Tu nombre y apellido"
            value={nombreCompleto}
            onChange={(e)=>setNombreCompleto(e.target.value)}
            style={{
              padding:"12px",
              borderRadius:"10px",
              border:"1px solid #ddd",
              fontSize:"15px"
            }}
          />


          <label style={{fontWeight:"bold"}}>
            ¿Asistirás al evento? *
          </label>


          <div
            style={{
              display:"flex",
              gap:"10px"
            }}
          >

            <button
              type="button"
              onClick={()=>setAsistencia("Sí, asistiré")}
              style={{
                flex:1,
                padding:"12px",
                borderRadius:"10px",
                border:
                asistencia==="Sí, asistiré"
                ?"2px solid #d9383a"
                :"1px solid #ddd",
                background:
                asistencia==="Sí, asistiré"
                ?"#fff5f5"
                :"white",
                color:"#d9383a",
                fontWeight:"bold",
                cursor:"pointer"
              }}
            >
              Sí, asistiré
            </button>


            <button
              type="button"
              onClick={()=>setAsistencia("No podré asistir")}
              style={{
                flex:1,
                padding:"12px",
                borderRadius:"10px",
                border:
                asistencia==="No podré asistir"
                ?"2px solid #d9383a"
                :"1px solid #ddd",
                background:
                asistencia==="No podré asistir"
                ?"#fff5f5"
                :"white",
                color:"#d9383a",
                fontWeight:"bold",
                cursor:"pointer"
              }}
            >
              No podré asistir
            </button>

          </div>


          <label style={{fontWeight:"bold"}}>
            Acompañantes adicionales
          </label>


          <select
            value={acompanantes}
            onChange={(e)=>setAcompanantes(e.target.value)}
            style={{
              padding:"12px",
              borderRadius:"10px",
              border:"1px solid #ddd"
            }}
          >

            <option>Voy solo/a</option>
            <option>+1 Acompañante</option>
            <option>+2 Acompañantes</option>
            <option>+3 Acompañantes</option>

          </select>


          <label style={{fontWeight:"bold"}}>
            Mensaje para la Quinceañera
          </label>


          <textarea
            rows="3"
            placeholder="Escribe unas palabras para Sara..."
            value={mensaje}
            onChange={(e)=>setMensaje(e.target.value)}
            style={{
              padding:"12px",
              borderRadius:"10px",
              border:"1px solid #ddd",
              resize:"none"
            }}
          />


          <button
            type="submit"
            disabled={cargando}
            style={{
              marginTop:"10px",
              padding:"14px",
              borderRadius:"12px",
              border:"none",
              background:"#d9383a",
              color:"white",
              fontSize:"16px",
              fontWeight:"bold",
              cursor:"pointer",
              opacity:cargando?".7":"1"
            }}
          >
            {
              cargando
              ?"Enviando..."
              :"Enviar Confirmación"
            }

          </button>


        </form>

      </div>

    </div>
  );
}