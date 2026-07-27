const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

// Habilitar CORS para permitir peticiones desde React
app.use(cors({
  origin: "*"
}));

app.use(express.json());

// Conexión a MySQL en XAMPP
const db = mysql.createConnection({
  host: "localhost",
  user: "root",          // Usuario por defecto de XAMPP
  password: "",          // Contraseña vacía por defecto
  database: "confirmaciones" // Nombre de tu base de datos en phpMyAdmin
});

db.connect((err) => {
  if (err) {
    console.error("Error conectando a MySQL:", err);
  } else {
    console.log("¡Conectado exitosamente a MySQL!");
  }
});

// Ruta para recibir los datos del formulario de confirmación
app.post("/api/confirmar", (req, res) => {
  const { nombre_completo, asistencia, acompanantes, mensaje } = req.body;

  const query = "INSERT INTO confirmaciones (nombre_completo, asistencia, acompanantes, mensaje) VALUES (?, ?, ?, ?)";

  db.query(query, [nombre_completo, asistencia, acompanantes, mensaje], (err, result) => {
    if (err) {
      console.error("Error al insertar en BD:", err);
      return res.status(500).json({ error: "Error al guardar en la base de datos" });
    }
    console.log("Nueva confirmación guardada con ID:", result.insertId);
    res.status(200).json({ mensaje: "Confirmación guardada con éxito" });
  });
});

// Servidor backend corriendo en el puerto 5000
app.listen(5000, () => {
  console.log("Servidor backend corriendo en puerto 5000");
});