# Instrucciones de Migración a MongoDB

## Dependencias Necesarias

Para que la aplicación funcione con MongoDB, necesitas instalar las siguientes dependencias:

```bash
npm install mongoose dotenv
```

O si prefieres instalar todo de una vez:

```bash
npm install
```

## Configuración de Variables de Entorno

1. Crea un archivo `.env` en la raíz del proyecto (puedes usar `.env.example` como referencia)
2. Agrega tu string de conexión de MongoDB:

```
MONGODB_URI=mongodb+srv://admin:tilin1234@cluster712.oxtcsyw.mongodb.net/?retryWrites=true&w=majority&appName=cluster712
```

**Nota:** El código ya tiene el string de conexión como fallback, pero es recomendable usar variables de entorno para mayor seguridad.

## Cambios Realizados

### 1. Modelos de Mongoose (`models/`)
- ✅ `User.js` - Modelo para usuarios
- ✅ `Category.js` - Modelo para categorías
- ✅ `Brand.js` - Modelo para marcas
- ✅ `Product.js` - Modelo para productos con referencias a Category y Brand

### 2. Conexión a MongoDB (`libs/mongodb.js`)
- ✅ Archivo de conexión que se ejecuta al iniciar la aplicación
- ✅ Manejo de eventos de conexión y desconexión
- ✅ Soporte para variables de entorno

### 3. Servicios Actualizados (`services/`)
Todos los servicios ahora usan Mongoose en lugar de arreglos en memoria:
- ✅ `usersService.js` - Métodos async/await con MongoDB
- ✅ `categoriesService.js` - Validaciones de integridad mantenidas
- ✅ `brandsService.js` - Validaciones de integridad mantenidas
- ✅ `productsService.js` - Usa `.populate()` para traer Category y Brand

### 4. Rutas Actualizadas (`routes/`)
Todas las rutas ahora usan `async/await` y manejan errores correctamente:
- ✅ `usersRouter.js`
- ✅ `categoriesRouter.js`
- ✅ `brandsRouter.js`
- ✅ `productsRouter.js`

### 5. Archivo Principal (`index.js`)
- ✅ Conexión a MongoDB al iniciar
- ✅ Carga de variables de entorno con dotenv

## Validaciones de Integridad Mantenidas

1. **No eliminar Category/Brand con Products asociados**: Se verifica antes de eliminar
2. **No desactivar Category/Brand con Products con stock**: Se verifica antes de desactivar
3. **Validación de Category/Brand activos al crear/actualizar Products**: Se verifica que existan y estén activos

## Cambios en los IDs

**IMPORTANTE:** Los IDs ahora son ObjectIds de MongoDB (strings de 24 caracteres) en lugar de números enteros. Asegúrate de que tu frontend o cliente use estos nuevos formatos de ID.

Ejemplo:
- Antes: `id: 1` (número)
- Ahora: `_id: "507f1f77bcf86cd799439011"` (string ObjectId)

## Endpoints que Funcionan

Todos los endpoints estándar CRUD están disponibles:

### Users
- `GET /users` - Obtener todos
- `GET /users/:id` - Obtener uno por ID
- `POST /users` - Crear
- `PATCH /users/:id` - Actualizar parcialmente
- `DELETE /users/:id` - Eliminar

### Categories
- `GET /categories` - Obtener todas
- `GET /categories/:id` - Obtener una por ID
- `POST /categories` - Crear
- `PATCH /categories/:id` - Actualizar parcialmente
- `DELETE /categories/:id` - Eliminar

### Brands
- `GET /brands` - Obtener todas
- `GET /brands/:id` - Obtener una por ID
- `POST /brands` - Crear
- `PATCH /brands/:id` - Actualizar parcialmente
- `DELETE /brands/:id` - Eliminar

### Products
- `GET /products` - Obtener todos (con populate de category y brand)
- `GET /products/:id` - Obtener uno por ID (con populate)
- `POST /products` - Crear
- `PATCH /products/:id` - Actualizar parcialmente
- `DELETE /products/:id` - Eliminar

## Ejecutar la Aplicación

```bash
# Modo desarrollo (con nodemon)
npm run dev

# Modo producción
npm start
```

La aplicación se conectará automáticamente a MongoDB al iniciar.

## Notas Adicionales

- Los productos ahora retornan los objetos completos de `categoryId` y `brandId` gracias a `.populate()`
- Todos los modelos incluyen `timestamps: true`, por lo que tendrás campos `createdAt` y `updatedAt` automáticamente
- Las validaciones de nombres únicos (categoryName, brandName, username) están implementadas a nivel de esquema

