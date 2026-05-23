# Guía de Ejecución Rápida

## Requisitos Previos
- Node.js 16+
- MongoDB (local o Atlas)

## Pasos para Ejecutar

### 1. Instalar Dependencias
```bash
npm install
```

### 2. Configurar MongoDB
Opción A: MongoDB Atlas (Recomendado)
```bash
# Crear archivo .env en la raíz del proyecto con:
MONGO_URI=mongodb+srv://usuario:contraseña@cluster.mongodb.net/agenda_contactos
PORT=3000
```

Opción B: MongoDB Local
```bash
# Crear archivo .env en la raíz del proyecto con:
MONGO_URI=mongodb://localhost:27017/agenda_contactos
PORT=3000
```

### 3. Ejecutar el Servidor

Modo Desarrollo (con auto-reinicio en cambios):
```bash
npm run dev
```

Modo Producción:
```bash
npm start
```

### 4. Acceder a la Aplicación
Abre tu navegador y ve a:
```
http://localhost:3000
```

## Funcionalidades Disponibles

### Crear Contacto
1. Rellenar formulario con:
   - Nombre (requerido)
   - Email (opcional)
   - Teléfono (opcional)
   - Notas (opcional)
2. Hacer clic en "Guardar"

### Editar Contacto
1. Hacer clic en botón "Editar" en el contacto
2. Modificar los campos deseados
3. Hacer clic en "Guardar" o "Cancelar"

### Eliminar Contacto
1. Hacer clic en botón "Eliminar"
2. Confirmar en el diálogo

### Ver Contactos
- La lista se actualiza automáticamente
- Los contactos se muestran ordenados por fecha de creación (más reciente primero)

## Notas Técnicas

### Almacenamiento Fallback
Si MongoDB no está disponible, el sistema funciona con almacenamiento en memoria (no persistente en reinicios). Esto es útil para demostración y desarrollo.

### Estructura del Código
```
.
├── config/         # Configuración (conexión a BD)
├── controllers/    # Lógica de negocio
├── models/         # Esquemas Mongoose
├── routes/         # Definición de rutas
├── public/         # Frontend (HTML/CSS/JS)
├── server.js       # Punto de entrada
├── package.json    # Dependencias
└── README.md       # Documentación
```

## Solución de Problemas

### Puerto 3000 ya está en uso
```bash
# Cambiar puerto en .env
PORT=3001
```

### Conexión a MongoDB rechazada
1. Verificar credenciales en `.env`
2. Verificar que IP está permitida en MongoDB Atlas
3. Verificar conexión a internet

### El servidor se reinicia constantemente
Verificar si hay errores en la consola. El servidor tiene fallback a almacenamiento en memoria si MongoDB falla.

## Contacto y Soporte
Para preguntas sobre el proyecto, revisar el archivo `README.md` y `CHANGELOG.md`.
