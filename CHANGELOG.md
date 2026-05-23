# Changelog - Agenda de Contactos

## [1.0.0] - 2026-05-22

### Agregado
- **Backend (API RESTful - 40%)**
  - Estructura modular con Modelos, Controladores y Rutas
  - Conexión a MongoDB (Atlas y local)
  - Endpoints CRUD completos:
    - `GET /api/contacts` - Obtener todos los contactos (200)
    - `GET /api/contacts/:id` - Obtener contacto específico (200/404)
    - `POST /api/contacts` - Crear contacto (201)
    - `PUT /api/contacts/:id` - Actualizar contacto (200/404)
    - `DELETE /api/contacts/:id` - Eliminar contacto (200/404)
  - Códigos de estado HTTP apropiados para cada respuesta
  - Fallback a almacenamiento en memoria si MongoDB no está disponible
  - Manejo de errores robusto

- **Frontend (Cliente HTML/JS/CSS - 40%)**
  - Interfaz intuitiva y responsiva con Bootstrap CDN
  - Operaciones asíncronas con `async/await` y `fetch`
  - Manipulación del DOM sin frameworks:
    - Listado dinámico de contactos
    - Formulario para crear y editar contactos
    - Botones para eliminar contactos
    - Validaciones en cliente
  - Diseño atractivo con estilos CSS personalizados
  - Componentes interactivos (formulario, lista, botones de acción)

- **Documentación y Repositorio (20%)**
  - `README.md` con:
    - Descripción del proyecto
    - Instrucciones de instalación y ejecución
    - Descripción de las rutas de la API
    - Estructura del proyecto
  - `.env.example` para configuración
  - `.gitignore` para control de versiones
  - `package.json` con dependencias y scripts

### Notas Técnicas
- Express.js para manejo de rutas
- Mongoose para ODM (Object-Document Mapping)
- Bootstrap 5 para diseño responsivo
- Almacenamiento fallback en memoria para demostración sin MongoDB
- Validación de datos en backend

### Cómo Ejecutar
1. Instalar: `npm install`
2. Configurar `.env` con `MONGO_URI` de MongoDB Atlas
3. Ejecutar: `npm run dev` (modo desarrollo con nodemon)
4. Acceder: `http://localhost:3000`

### Testing Manual
- ✅ Crear contacto: Funcionando correctamente (201)
- ✅ Listar contactos: Recupera todos los registros (200)
- ✅ Actualizar contacto: Modifica datos existentes (200)
- ✅ Eliminar contacto: Remueve registros (200)
- ✅ Validaciones: El campo nombre es requerido
- ✅ Interfaz responsiva: Compatible con diferentes tamaños de pantalla
