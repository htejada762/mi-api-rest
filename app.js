// app.js
const express = require('express');
const app = express();
const path = require('path');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Sirve los archivos de la carpeta public
app.use(express.static(path.join(__dirname, 'public')));

// Tus rutas de usuarios
const usuariosRouter = require('./routes/usuarios');
app.use('/api/usuarios', usuariosRouter);

app.listen(3000, () => {
  console.log('Servidor corriendo en http://localhost:3000');
});