// src/app.js
const express = require('express');
const cors = require('cors');
const sequelize = require('./config/database');

// Importar las rutas
const clienteRoutes = require('./routes/clienteRoutes');
const vehiculoRoutes = require('./routes/vehiculoRoutes');
const estadoVehiculoRoutes = require('./routes/estadoVehiculoRoutes');
const reservaRoutes = require('./routes/reservaRoutes');
const pagoRoutes = require('./routes/pagoRoutes');

// Crear la aplicación Express
const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares globales
app.use(cors()); // Permitir peticiones desde otros dominios
app.use(express.json()); // Parsear JSON en las peticiones
app.use(express.urlencoded({ extended: true })); // Parsear formularios

// Middleware para logging de peticiones
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Ruta de bienvenida
app.get('/', (req, res) => {
  res.json({
    mensaje: 'AutoGo Alquiler de Autos',
    version: '1.0.1',
    endpoints: {
      clientes: '/api/clientes',
      vehiculos: '/api/vehiculos',
      estadoVehiculos: '/api/estado-vehiculos',
      reservas: '/api/reservas',
      pagos: '/api/pagos'
    },
    documentacion: 'Consulta la guía para ver todos los endpoints disponibles'
  });
});

// Configurar las rutas de la API
app.use('/api/clientes', clienteRoutes);
app.use('/api/vehiculos', vehiculoRoutes);
app.use('/api/estado-vehiculos', estadoVehiculoRoutes);
app.use('/api/reservas', reservaRoutes);
app.use('/api/pagos', pagoRoutes);

// Middleware para manejar rutas no encontradas
app.use((req, res) => {
  res.status(404).json({
    mensaje: 'Ruta no encontrada',
    ruta_solicitada: req.originalUrl,
    metodo: req.method,
    sugerencia: 'Verifica la URL y el método HTTP'
  });
});

// Middleware global para manejo de errores
app.use((error, req, res, next) => {
  console.error('Error no manejado:', error);
  res.status(500).json({
    mensaje: 'Error interno del servidor',
    error: process.env.NODE_ENV === 'development' ? error.message : 'Algo salió mal'
  });
});

// Función para iniciar el servidor
async function iniciarServidor() {
  try {
    console.log('Conectando a la base de datos...');
    await sequelize.authenticate();
    console.log('Conexión a MySQL exitosa');

    // Opción para sincronizar modelos en desarrollo
    // await sequelize.sync({ alter: true });
    // console.log('Modelos sincronizados');

    app.listen(PORT, () => {
      console.log('Servidor iniciado exitosamente');
      console.log(`URL: http://localhost:${PORT}`);
      console.log(`API Base: http://localhost:${PORT}/api`);
      console.log('Endpoints disponibles:');
      console.log(' - GET /api/clientes');
      console.log(' - POST /api/clientes');
      console.log(' - GET /api/vehiculos');
      console.log(' - POST /api/vehiculos');
      console.log(' - GET /api/estado-vehiculos');
      console.log(' - POST /api/estado-vehiculos');
      console.log(' - GET /api/reservas');
      console.log(' - POST /api/reservas');
      console.log(' - GET /api/pagos');
      console.log(' - POST /api/pagos');
      console.log('');
      console.log('Para detener el servidor: Ctrl + C');
    });
  } catch (error) {
    console.error('Error al iniciar el servidor:', error.message);
    process.exit(1);
  }
}

// Iniciar el servidor
iniciarServidor();

module.exports = app;