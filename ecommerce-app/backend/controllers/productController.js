const Product = require('../models/Product');

// Controller produit : couche de logique entre routes et modèle Product
// Chaque méthode gère la requête HTTP, appelle le modèle et renvoie la réponse JSON

// Récupère tous les produits
exports.getAll = async (req, res) => {
  try {
    const products = await Product.getAll();
    res.json(products);
  } catch (error) {
    // Erreur serveur
    res.status(500).json({ error: error.message });
  }
};

// Récupère un produit par ID (params.id)
exports.getById = async (req, res) => {
  try {
    const product = await Product.getById(req.params.id);
    if (!product) {
      // Produit non trouvé -> 404
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Crée un nouveau produit (body: name, description, price, stock, image_url)
exports.create = async (req, res) => {
  try {
    const { name, description, price, stock, image_url } = req.body;
    
    // Validation minimale
    if (!name || !price) {
      return res.status(400).json({ error: 'Name and price are required' });
    }
    
    const product = await Product.create({
      name,
      description,
      price,
      stock: stock || 0,
      image_url
    });
    
    // Retourne le produit créé (201)
    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
