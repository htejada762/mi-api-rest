const express = require('express');
const app = express();
const PORT = 3000;

// Middleware para procesar JSON en el cuerpo de las peticiones (req.body)
app.use(express.json());

// Importar rutas de usuarios
const usuariosRoutes = require('./routes/usuarios');
app.use('/usuarios', usuariosRoutes);

// Servidor escuchando
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});