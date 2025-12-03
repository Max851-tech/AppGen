// Serveur principal Express pour l'application e-commerce
// Ce fichier configure les middlewares, initialise la base de données,
// monte les routes API et démarre le serveur.
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const { initializeDatabase } = require('./database/db');
const productsRoutes = require('./routes/products');
const cartRoutes = require('./routes/cart');
const paymentRoutes = require('./routes/payment');

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares globaux
// - CORS: autorise les requêtes depuis le front (http://localhost:3000)
// - bodyParser: parse le JSON et les form-encoded bodies
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Initialisation de la base de données SQLite (création tables + données sample)
initializeDatabase();

// Montage des routes API
// - /api/products => gestion des produits
// - /api/cart     => gestion du panier
// - /api/payment  => simulation de paiement / commandes
app.use('/api/products', productsRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/payment', paymentRoutes);

// Endpoint de santé simple pour vérifier que le serveur répond
app.get('/api/health', (req, res) => {
  res.json({ status: 'Backend is running' });
});

// Middleware global de gestion d'erreur (capture les erreurs non gérées)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// Démarrage du serveur
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;
