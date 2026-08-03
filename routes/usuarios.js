const express = require('express');
const router = express.Router();

// Arreglo en memoria con un registro inicial de ejemplo
let usuarios = [
  {
    id: 1,
    nombre: 'Juan Pérez',
    email: 'juan@email.com',
    ciudad: 'Santo Domingo',
    empresa: 'Tech Solutions',
    telefono: '809-555-1234',
    website: 'www.techsolutions.com'
  }
];

// Contador para la generación de IDs automáticos
let idCounter = 2;

// Función auxiliar para validar campos requeridos
const validarCampos = (body) => {
  const campos = ['nombre', 'email', 'ciudad', 'empresa', 'telefono', 'website'];
  const faltantes = [];

  campos.forEach((campo) => {
    if (!body[campo] || String(body[campo]).trim() === '') {
      faltantes.push(campo);
    }
  });

  return faltantes;
};

// 1. GET /usuarios - Obtener todos los usuarios
router.get('/', (req, res) => {
  res.status(200).json(usuarios);
});

// 2. GET /usuarios/:id - Obtener un usuario por ID
router.get('/:id', (req, res) => {
  const idParam = parseInt(req.params.id);
  const usuario = usuarios.find((u) => u.id === idParam);

  if (!usuario) {
    return res.status(404).json({
      error: 'Usuario no encontrado'
    });
  }

  res.status(200).json(usuario);
});

// 3. POST /usuarios - Registrar un nuevo usuario (ID autogenerado)
router.post('/', (req, res) => {
  const { nombre, email, ciudad, empresa, telefono, website } = req.body;

  // Validación de campos no vacíos
  const faltantes = validarCampos(req.body);
  if (faltantes.length > 0) {
    return res.status(400).json({
      error: 'Todos los campos son obligatorios',
      camposFaltantes: faltantes
    });
  }

  const nuevoUsuario = {
    id: idCounter++,
    nombre: nombre.trim(),
    email: email.trim(),
    ciudad: ciudad.trim(),
    empresa: empresa.trim(),
    telefono: telefono.trim(),
    website: website.trim()
  };

  usuarios.push(nuevoUsuario);
  res.status(201).json({
    mensaje: 'Usuario creado exitosamente',
    usuario: nuevoUsuario
  });
});

// 4. PUT /usuarios/:id - Actualizar toda la información de un usuario
router.put('/:id', (req, res) => {
  const idParam = parseInt(req.params.id);
  const index = usuarios.findIndex((u) => u.id === idParam);

  if (index === -1) {
    return res.status(404).json({
      error: 'Usuario no encontrado'
    });
  }

  // Validación de campos obligatorios
  const faltantes = validarCampos(req.body);
  if (faltantes.length > 0) {
    return res.status(400).json({
      error: 'Todos los campos son obligatorios para actualizar',
      camposFaltantes: faltantes
    });
  }

  const { nombre, email, ciudad, empresa, telefono, website } = req.body;

  usuarios[index] = {
    id: idParam,
    nombre: nombre.trim(),
    email: email.trim(),
    ciudad: ciudad.trim(),
    empresa: empresa.trim(),
    telefono: telefono.trim(),
    website: website.trim()
  };

  res.status(200).json({
    mensaje: 'Usuario actualizado exitosamente',
    usuario: usuarios[index]
  });
});

// 5. DELETE /usuarios/:id - Eliminar un usuario
router.delete('/:id', (req, res) => {
  const idParam = parseInt(req.params.id);
  const index = usuarios.findIndex((u) => u.id === idParam);

  if (index === -1) {
    return res.status(404).json({
      error: 'Usuario no encontrado'
    });
  }

  const usuarioEliminado = usuarios.splice(index, 1)[0];

  res.status(200).json({
    mensaje: 'Usuario eliminado exitosamente',
    usuario: usuarioEliminado
  });
});

module.exports = router;