// server.js
const express = require("express");
const app = express();
const path = require("path");
const PORT = 3000;

app.use(express.static(path.join(__dirname, "../Front")));

// Ruta de prueba
app.get("/", (req, res) => {
  res.send("Servidor funcionando");
});

// Arrancar servidor en puerto 3000
app.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000");
});
