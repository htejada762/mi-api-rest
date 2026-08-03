# 🚀 API REST de Usuarios (Node.js + Express)

Esta es una API RESTful desarrollada con **Node.js** y **Express** que permite administrar un listado de usuarios almacenados en memoria (mediante un arreglo de objetos sin base de datos). 

El proyecto implementa todas las operaciones básicas del CRUD (`Create`, `Read`, `Update`, `Delete`) y cuenta con validaciones de campos obligatorios.

---

## 🛠️ Tecnologías Utilizadas

* **Node.js**: Entorno de ejecución para JavaScript en el servidor.
* **Express.js**: Framework web para gestionar las rutas y peticiones HTTP.
* **Postman**: Herramienta utilizada para el testing y validación de los endpoints.

---

## 📁 Estructura del Proyecto

```text
MI-API-REST/
├── .postman/
│   └── resources.yaml
├── node_modules/
├── postman/
│   ├── collections/
│   ├── documents/
│   ├── environments/
│   ├── flows/
│   ├── globals/
│   ├── mocks/
│   └── specs/
├── routes/
│   └── usuarios.js
├── app.js
├── coleccion_postman.json
├── package-lock.json
├── package.json
└── README.md