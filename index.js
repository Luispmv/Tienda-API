// Cargar variables de entorno
require('dotenv').config();

const express = require('express');
const routerApi = require('./routes/rutas');
const { swaggerUi, swaggerSpec } = require('./docs/swaggerDocs');
const { logErrors, errorHandler } = require('./middlewares/errorHandler');
const connectDB = require('./libs/mongodb');

// 🔹 Importar los servicios
const BrandsService = require('./services/brandsService');
const CategoriesService = require('./services/categoriesService');
const ProductsService = require('./services/productsService');

const app = express();
const port = 3000;

app.use(express.json());

// 🔹 Conectar a MongoDB antes de iniciar el servidor
connectDB();

// 🔹 Crear las instancias base de los servicios
const brandsService = new BrandsService();
const categoriesService = new CategoriesService();
const productsService = new ProductsService(brandsService, categoriesService);

// 🔹 Establecer las referencias cruzadas (relaciones)
brandsService.setProductService(productsService);
categoriesService.setProductService(productsService);

// 🔹 Pasar los servicios al router principal
routerApi(app, { productsService, brandsService, categoriesService });

// 🔹 Documentación Swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec)); 

// 🔹 Rutas base de tu servidor
app.get("/", (req, res) => {
  res.send("Hola desde mi server en Express");
});

app.get("/nuevaruta", (req, res) => {
  res.send("Hola desde una nueva ruta");
});

app.get("/users", (req, res) => {
  const { username, lastname } = req.query;
  if (username && lastname) {
    res.json({ username, lastname });
  } else {
    res.send("No hay parámetros query");
  }
});

// 🔹 Middleware de errores
app.use(logErrors);
app.use(errorHandler);

app.listen(port, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${port}`);
  console.log(`📄 Swagger disponible en http://localhost:${port}/api-docs`);
});
