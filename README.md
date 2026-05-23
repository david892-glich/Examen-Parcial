# Agenda de Contactos

Sistema CRUD completo desarrollado para el examen parcial de Programación. Implementa un backend RESTful con Node.js/Express/MongoDB y un frontend responsivo con HTML/CSS/JavaScript vanilla.

## 📋 Características

### Backend (API RESTful - 40%)
- ✅ Estructura modular: Modelos, Controladores, Rutas
- ✅ CRUD completo con códigos HTTP apropiados
- ✅ Conexión a MongoDB (Atlas o local)
- ✅ Fallback a almacenamiento en memoria
- ✅ Validación de datos y manejo de errores

### Frontend (40%)
- ✅ Interfaz intuitiva y responsiva
- ✅ Operaciones asíncronas con `async/await` y `fetch`
- ✅ Manipulación del DOM sin frameworks
- ✅ Diseño atractivo con Bootstrap CDN
- ✅ Componentes interactivos

### Documentación (20%)
- ✅ README.md con instrucciones completas
- ✅ .env.example para configuración
- ✅ CHANGELOG.md con historial de desarrollo
- ✅ QUICKSTART.md con guía rápida

## 🚀 Inicio Rápido

### Requisitos
- Node.js 16+
- MongoDB (local o Atlas)

### Instalación

1. **Instalar dependencias:**
```bash
npm install
```

2. **Configurar base de datos:** Crear archivo `.env` en la raíz:
```env
MONGO_URI=mongodb+srv://usuario:contraseña@cluster.mongodb.net/agenda_contactos
PORT=3000
```

3. **Ejecutar servidor:**
```bash
npm run dev
```

4. **Abrir en navegador:**
```
http://localhost:3000
```

## 📡 API - Rutas Disponibles

| Método | Ruta | Descripción | Respuesta |
|--------|------|-------------|-----------|
| GET | `/api/contacts` | Obtener todos los contactos | 200 |
| GET | `/api/contacts/:id` | Obtener contacto por ID | 200/404 |
| POST | `/api/contacts` | Crear nuevo contacto | 201 |
| PUT | `/api/contacts/:id` | Actualizar contacto | 200/404 |
| DELETE | `/api/contacts/:id` | Eliminar contacto | 200/404 |

### Ejemplo de Payload (POST/PUT)
```json
{
  "name": "Juan Pérez",
  "email": "juan@example.com",
  "phone": "+34 612 345 678",
  "notes": "Cliente importante"
}
```

## 📁 Estructura del Proyecto

```
.
├── config/              # Configuración de base de datos
│   └── db.js           # Conexión Mongoose
├── controllers/         # Lógica de negocio
│   └── contactController.js
├── models/             # Esquemas Mongoose
│   └── contactModel.js
├── routes/             # Definición de rutas
│   └── contactRoutes.js
├── public/             # Frontend
│   ├── index.html
│   ├── app.js
│   └── styles.css
├── server.js           # Punto de entrada
├── package.json        # Dependencias
├── .env.example        # Configuración de referencia
├── README.md           # Esta documentación
├── CHANGELOG.md        # Historial de desarrollo
└── QUICKSTART.md       # Guía rápida
```

## 🛠️ Stack Tecnológico

**Backend:**
- Express.js - Framework web
- Mongoose - ODM para MongoDB
- CORS - Manejo de CORS
- Dotenv - Variables de entorno

**Frontend:**
- HTML5
- CSS3 (Bootstrap 5 CDN)
- JavaScript vanilla (async/await, fetch)

**Database:**
- MongoDB (Atlas)

## ✅ Validaciones

- Campo `name` es requerido al crear/actualizar contacto
- Email debe ser válido (validación en cliente)
- Teléfono y notas son opcionales
- Fallback a almacenamiento en memoria si MongoDB falla

## 🧪 Testing

Todas las funciones CRUD han sido probadas:
- ✅ Crear contacto
- ✅ Listar contactos
- ✅ Obtener contacto por ID
- ✅ Actualizar contacto
- ✅ Eliminar contacto

## 📝 Notas

- El frontend usa `fetch` API con `async/await` para todas las llamadas asincrónicas
- No se utilizan frameworks frontend (React, Angular, Vue)
- El diseño es completamente responsivo
- El servidor está configurado para servir archivos estáticos desde `public/`

## 🔧 Troubleshooting

**Puerto 3000 en uso:**
```bash
# Cambiar PORT en .env
PORT=3001
npm run dev
```

**Conexión MongoDB rechazada:**
1. Verificar MONGO_URI en .env
2. Verificar credenciales
3. Verificar IP permitida en MongoDB Atlas
4. El sistema funcionará con almacenamiento en memoria si falla

## 📄 Archivos de Documentación

- **README.md** (este archivo): Documentación principal
- **QUICKSTART.md**: Guía rápida de ejecución
- **CHANGELOG.md**: Historial de cambios y desarrollo
