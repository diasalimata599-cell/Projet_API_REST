// Importer mongoose
const mongoose = require('mongoose');

// Définir le schéma de l'utilisateur
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true, // obligatoire
  },
  email: {
    type: String,
    required: true,
    unique: true, // pas deux emails identiques
  },
  age: {
    type: Number,
    required: false,
  }
});

// Exporter le modèle
module.exports = mongoose.model('User', userSchema);