import mongoose from 'mongoose';

const GastoSchema = new mongoose.Schema({
  descripcion: {
    type: String,
    required: [true, 'La descripción es requerida'],
  },
  monto: {
    type: Number,
    required: [true, 'El monto es requerido'],
  },
  categoria: {
    type: String,
    required: [true, 'La categoría es requerida'],
    enum: ['Vivienda', 'Transporte', 'Alimentación', 'Servicios', 'Entretenimiento', 'Salud', 'Educación', 'Ropa', 'Otros']
  },
  fecha: {
    type: Date,
    default: Date.now,
  }
});

export default mongoose.models.Gasto || mongoose.model('Gasto', GastoSchema);