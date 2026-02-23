const mongoose = require('mongoose');

// Definimos el esquema según lo que pide el PDF: nombre y conteo de días [cite: 13, 15]
const habitoSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    completado: { type: Boolean, default: false },
    conteoDias: { type: Number, default: 0 }, // Para llegar a los 66 días [cite: 15]
    fechaCreacion: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Habito', habitoSchema);