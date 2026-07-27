const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors({
  origin: "*"
}));

app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "confirmaciones"
});

db.connect((err) => {
  if (err) {
    console.error("Error conectando a MySQL:", err);
  } else {
    console.log("¡Conectado exitosamente a MySQL!");
  }
});

app.post("/api/confirmar", (req, res) => {

  const {
    nombre_completo,
    asistencia,
    acompanantes,
    mensaje
  } = req.body;

  if (!nombre_completo || nombre_completo.trim() === "") {
    return res.status(400).json({
      mensaje: "El nombre es obligatorio."
    });
  }

  const verificar =
    "SELECT id FROM confirmaciones WHERE nombre_completo = ?";

  db.query(verificar, [nombre_completo.trim()], (err, rows) => {

    if (err) {
      console.error(err);
      return res.status(500).json({
        mensaje: "Error en la base de datos."
      });
    }

    if (rows.length > 0) {
      return res.status(409).json({
        mensaje: "Ya existe una confirmación."
      });
    }

    const insertar = `
      INSERT INTO confirmaciones
      (nombre_completo, asistencia, acompanantes, mensaje)
      VALUES (?, ?, ?, ?)
    `;

    db.query(
      insertar,
      [
        nombre_completo.trim(),
        asistencia,
        acompanantes,
        mensaje
      ],
      (err, result) => {

        if (err) {
          console.error(err);

          return res.status(500).json({
            mensaje: "No fue posible guardar."
          });
        }

        res.status(200).json({
          mensaje: "Confirmación registrada correctamente."
        });

      });

  });

});

app.listen(5000, () => {
  console.log("Servidor backend corriendo en el puerto 5000");
});