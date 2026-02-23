require('dotenv').config(); 
const express = require('express');
const mongoose = require('mongoose');
const Habito = require('./models/Habito'); 

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// CONEXIÓN A MONGODB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ ¡Conexión exitosa a MongoDB Atlas!'))
  .catch((error) => console.error('❌ Error al conectar a MongoDB:', error));

//  RUTAS - Endpoints

// 1. ALTAS: Crear un nuevo hábito
app.post('/api/habitos', async (req, res) => {
    try {
        const nuevoHabito = new Habito(req.body);
        await nuevoHabito.save();
        res.status(201).json(nuevoHabito);
    } catch (error) {
        res.status(400).json({ mensaje: 'Error al crear hábito', error });
    }
});

// 2. BAJAS: Eliminar un hábito por ID
app.delete('/api/habitos/:id', async (req, res) => {
    try {
        const habitoEliminado = await Habito.findByIdAndDelete(req.params.id);
        if (!habitoEliminado) return res.status(404).json({ mensaje: 'Hábito no encontrado' });
        res.json({ mensaje: 'Hábito eliminado correctamente', habitoEliminado });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al eliminar', error });
    }
});

// 3. CAMBIOS: Actualizar un hábito (ej. marcar como completado)
app.patch('/api/habitos/:id', async (req, res) => {
    try {
        const habitoActualizado = await Habito.findByIdAndUpdate(
            req.params.id, 
            req.body, 
            { new: true } // Para que devuelva el objeto ya actualizado
        );
        res.json(habitoActualizado);
    } catch (error) {
        res.status(400).json({ mensaje: 'Error al actualizar', error });
    }
});

app.get('/', (req, res) => {
  res.send('Servidor y Base de Datos listos para la entrega.');
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});