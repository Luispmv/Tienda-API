const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API de Tienda — Documentación',
      version: '1.0.0',
      description: 'Documentación de la API con Swagger UI',
    },
    servers: [
      { url: 'http://localhost:3000', description: 'Servidor local' },
    ],
    tags: [
      { name: 'Usuarios', description: 'Operaciones relacionadas con usuarios' },
      { name: 'Productos', description: 'Gestión de productos' },
      { name: 'Categorías', description: 'Gestión de categorías' },
      { name: 'Marcas', description: 'Gestión de marcas' },
    ],
  },
  apis: [],
};

const swaggerSpec = swaggerJsdoc(options);

swaggerSpec.paths = {

  // --- USERS ---
  '/users': {
    get: {
      tags: ['Usuarios'],
      summary: 'Obtener todos los usuarios',
      responses: { 200: { description: 'Lista de usuarios' } },
    },
    post: {
      tags: ['Usuarios'],
      summary: 'Crear un nuevo usuario',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['name', 'username', 'password'],
              properties: {
                name: { type: 'string' },
                username: { type: 'string' },
                password: { type: 'string' },
              },
            },
          },
        },
      },
      responses: { 201: { description: 'Usuario creado exitosamente' } },
    },
  },
  '/users/{id}': {
    get: {
      tags: ['Usuarios'],
      summary: 'Obtener usuario por ID',
      parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
      responses: {
        200: { description: 'Usuario encontrado' },
        404: { description: 'Usuario no encontrado' },
      },
    },
    put: {
      tags: ['Usuarios'],
      summary: 'Actualizar usuario completamente',
      parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['name', 'username', 'password'],
              properties: {
                name: { type: 'string' },
                username: { type: 'string' },
                password: { type: 'string' },
              },
            },
          },
        },
      },
      responses: { 200: { description: 'Usuario actualizado' } },
    },
    patch: {
      tags: ['Usuarios'],
      summary: 'Actualizar parcialmente un usuario',
      parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              properties: {
                name: { type: 'string' },
                username: { type: 'string' },
                password: { type: 'string' },
              },
            },
          },
        },
      },
      responses: { 200: { description: 'Usuario modificado' } },
    },
    delete: {
      tags: ['Usuarios'],
      summary: 'Eliminar usuario',
      parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
      responses: { 200: { description: 'Usuario eliminado' } },
    },
  },

  // --- PRODUCTS ---
  '/products': {
    get: {
      tags: ['Productos'],
      summary: 'Obtener todos los productos',
      responses: { 200: { description: 'Lista de productos' } },
    },
    post: {
      tags: ['Productos'],
      summary: 'Crear un nuevo producto',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              properties: {
                productName: { type: 'string' },
                description: { type: 'string' },
                price: { type: 'number' },
                image: { type: 'string' },
                categoryId: { type: 'string' },
                brandId: { type: 'string' },
                stock: { type: 'number', default: 0, minimum: 0 },
              },
            },
          },
        },
      },
      responses: { 201: { description: 'Producto creado exitosamente' } },
    },
  },
  '/products/{id}': {
    get: {
      tags: ['Productos'],
      summary: 'Obtener producto por ID',
      parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
      responses: {
        200: { description: 'Producto encontrado' },
        404: { description: 'Producto no encontrado' },
      },
    },
    patch: {
      tags: ['Productos'],
      summary: 'Actualizar parcialmente un producto',
      parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              properties: {
                productName: { type: 'string' },
                description: { type: 'string' },
                price: { type: 'number' },
                image: { type: 'string' },
                categoryId: { type: 'string' },
                brandId: { type: 'string' },
                stock: { type: 'number', minimum: 0 },
              },
            },
          },
        },
      },
      responses: { 200: { description: 'Producto modificado' } },
    },
    delete: {
      tags: ['Productos'],
      summary: 'Eliminar un producto',
      parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
      responses: { 200: { description: 'Producto eliminado' } },
    },
  },

  // --- CATEGORIES ---
  '/categories': {
    get: {
      tags: ['Categorías'],
      summary: 'Obtener todas las categorías',
      responses: { 200: { description: 'Lista de categorías' } },
    },
    post: {
      tags: ['Categorías'],
      summary: 'Crear una nueva categoría',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['categoryName', 'description'],
              properties: {
                categoryName: { type: 'string' },
                description: { type: 'string' },
                active: { type: 'boolean' },
              },
            },
          },
        },
      },
      responses: {
        201: { description: 'Categoría creada exitosamente' },
        400: { description: 'Datos inválidos o incompletos' },
      },
    },
  },
  '/categories/{id}': {
    get: {
      tags: ['Categorías'],
      summary: 'Obtener una categoría por ID',
      parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
      responses: {
        200: { description: 'Categoría encontrada' },
        404: { description: 'Categoría no encontrada' },
      },
    },
    put: {
      tags: ['Categorías'],
      summary: 'Actualizar categoría completamente',
      parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['categoryName', 'description', 'active'],
              properties: {
                categoryName: { type: 'string' },
                description: { type: 'string' },
                active: { type: 'boolean' },
              },
            },
          },
        },
      },
      responses: { 200: { description: 'Categoría actualizada' } },
    },
    patch: {
      tags: ['Categorías'],
      summary: 'Actualizar parcialmente una categoría',
      parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              properties: {
                categoryName: { type: 'string' },
                description: { type: 'string' },
                active: { type: 'boolean' },
              },
            },
          },
        },
      },
      responses: { 200: { description: 'Categoría modificada' } },
    },
    delete: {
      tags: ['Categorías'],
      summary: 'Eliminar una categoría',
      parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
      responses: {
        200: { description: 'Categoría eliminada exitosamente' },
        404: { description: 'Categoría no encontrada' },
      },
    },
  },

  // --- BRANDS ---
  '/brands': {
    get: {
      tags: ['Marcas'],
      summary: 'Obtener todas las marcas',
      responses: { 200: { description: 'Lista de marcas' } },
    },
    post: {
      tags: ['Marcas'],
      summary: 'Crear una nueva marca',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['brandName', 'description'],
              properties: {
                brandName: { type: 'string', example: 'Nike' },
                description: { type: 'string', example: 'Marca de ropa deportiva' },
                active: { type: 'boolean', example: true },
              },
            },
          },
        },
      },
      responses: {
        201: { description: 'Marca creada exitosamente' },
        400: { description: 'Faltan campos requeridos' },
      },
    },
  },
  '/brands/{id}': {
    get: {
      tags: ['Marcas'],
      summary: 'Obtener una marca por ID',
      parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
      responses: {
        200: { description: 'Marca encontrada' },
        404: { description: 'Marca no encontrada' },
      },
    },
    put: {
      tags: ['Marcas'],
      summary: 'Actualizar marca completamente',
      parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['brandName', 'description', 'active'],
              properties: {
                brandName: { type: 'string' },
                description: { type: 'string' },
                active: { type: 'boolean' },
              },
            },
          },
        },
      },
      responses: { 200: { description: 'Marca actualizada' } },
    },
    patch: {
      tags: ['Marcas'],
      summary: 'Actualizar parcialmente una marca',
      parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              properties: {
                brandName: { type: 'string' },
                description: { type: 'string' },
                active: { type: 'boolean' },
              },
            },
          },
        },
      },
      responses: { 200: { description: 'Marca modificada' } },
    },
    delete: {
      tags: ['Marcas'],
      summary: 'Eliminar una marca',
      parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
      responses: {
        200: { description: 'Marca eliminada exitosamente' },
        404: { description: 'Marca no encontrada o no se puede eliminar porque tiene productos asociados' },
      },
    },
  },
};

module.exports = { swaggerUi, swaggerSpec };
