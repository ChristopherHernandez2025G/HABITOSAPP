# App de Control de Hábitos - Backend

Este proyecto es el backend para una aplicación inspirada en "Hábitos Atómicos", diseñada para ayudar a las personas a gestionar y mantener sus hábitos durante un periodo de 66 días.

## Tecnologías utilizadas
- Node.js y Express.js para el servidor
- MongoDB Atlas y Mongoose para la base de datos
- Dotenv para la gestión de variables de entorno.

## Instrucciones de ejecución
1. Clonar el repositorio.
2. Crear un archivo `.env` en la raíz con las variables:
   * `MONGODB_URI`: Tu cadena de conexión de MongoDB Atlas.
   * `PORT`: 3000.
3. Ejecutar `npm install` para instalar dependencias.
4. Ejecutar `npm run dev` para iniciar el servidor en modo desarrollo.

## Endpoints disponibles (Semana 1)
* `POST /api/habitos`: Crea un nuevo hábito (Altas).
* `DELETE /api/habitos/:id`: Elimina un hábito (Bajas).
* `PATCH /api/habitos/:id`: Actualiza el progreso de un hábito (Cambios).