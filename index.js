const express = require('express');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json()); // Para leer JSON en el body

// Ruta para recibir datos JSON
app.post('/datos', (req, res) => {
  const { nombre, apellido } = req.body;

  console.log(`Datos recibidos: ${nombre} ${apellido}`);

  res.json({
    status: 'ok',
    mensaje: `Hola ${nombre} ${apellido}, datos recibidos correctamente`
  });
});

// Puerto (Railway asigna PORT automáticamente)
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor escuchando en el puerto ${PORT}`);
});