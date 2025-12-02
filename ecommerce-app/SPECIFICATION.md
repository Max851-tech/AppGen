# 📋 Spécification Détaillée - Application E-Commerce

**Version:** 1.0.0  
**Date:** Décembre 2, 2025  
**Auteur:** Max851-tech  
**Stack:** Node.js + Express, React 18, SQLite

---

## 📌 Vue d'ensemble

Application e-commerce complète et fonctionnelle permettant aux utilisateurs de :
- Parcourir un catalogue de produits
- Ajouter des articles au panier
- Effectuer un achat (paiement simulé)
- Recevoir une confirmation de commande avec un ID de commande

**Type d'application** : Full-stack SPA (Single Page Application)  
**Architecture** : Frontend React + Backend Node.js/Express + Base de données SQLite

---

## 🎯 Objectifs & Fonctionnalités Principales

### 1. Catalogue de Produits
- ✅ Affichage de 6 produits avec images, description, prix, stock
- ✅ Gestion dynamique des stocks (mise à jour lors d'un achat)
- ✅ Affichage du statut stock (En stock, Peu disponible, Rupture)
- ✅ Interface responsive (desktop, tablette, mobile)

### 2. Panier d'Achat
- ✅ Système de panier basé sur une session (localStorage)
- ✅ Ajout/suppression d'articles
- ✅ Modification de quantités
- ✅ Calcul automatique du total
- ✅ Visualisation claire avec badge de compteur

### 3. Processus de Paiement
- ✅ Page de confirmation avant paiement
- ✅ Paiement simulé (pas d'intégration Stripe/PayPal)
- ✅ Génération automatique d'ID de commande
- ✅ Message de succès avec l'ID de la commande
- ✅ Création nouvelle session après achat

### 4. API Backend
- ✅ 11 endpoints RESTful
- ✅ Gestion complète produits, panier, commandes
- ✅ Validation des données
- ✅ Gestion des erreurs avec codes HTTP appropriés

---

## 🏗️ Architecture Détaillée

### Frontend (React 18)

**Structure de dossiers :**
```
frontend/
├── src/
│   ├── App.js                    # Composant racine avec routing
│   ├── App.css                   # Styles globaux
│   ├── index.js                  # Point d'entrée React
│   ├── api.js                    # Client Axios pour l'API
│   ├── components/
│   │   ├── ProductCard.js        # Carte produit (affichage + ajout panier)
│   │   ├── ProductCard.css
│   │   ├── CartItem.js           # Ligne panier (quantité + suppression)
│   │   └── CartItem.css
│   ├── hooks/
│   │   ├── useProducts.js        # Hook: récupérer tous les produits
│   │   ├── useCart.js            # Hook: gestion complète du panier
│   │   └── usePayment.js         # Hook: traiter le paiement
│   ├── pages/
│   │   ├── Catalog.js            # Page catalogue (grille produits)
│   │   ├── Catalog.css
│   │   ├── Cart.js               # Page panier (liste + checkout)
│   │   └── Cart.css
│   ├── __tests__/
│   │   ├── ProductCard.test.js
│   │   └── useProducts.test.js
│   ├── setupTests.js
│   └── index.css
├── public/
│   ├── index.html                # Template HTML
│   └── images/
│       └── keyboard1.jpg          # Image du clavier
├── package.json
├── jest.config.js
└── .env                           # Variables d'env
```

### Backend (Node.js + Express)

**Structure de dossiers :**
```
backend/
├── index.js                      # Entrée Express
├── database/
│   └── db.js                     # Initialisation SQLite + tables
├── models/
│   ├── Product.js                # Classe Product (CRUD)
│   ├── CartItem.js               # Classe CartItem (panier)
│   └── Order.js                  # Classe Order (commandes)
├── controllers/
│   ├── productController.js       # Logique métier produits
│   ├── cartController.js          # Logique métier panier
│   └── paymentController.js       # Logique métier paiement
├── routes/
│   ├── products.js               # GET /api/products, POST, etc.
│   ├── cart.js                   # GET /api/cart/:sessionId, etc.
│   └── payment.js                # POST /api/payment/process, etc.
├── __tests__/
│   └── api.test.js               # Tests Jest + Supertest
├── ecommerce.db                  # Base de données SQLite
├── package.json
├── jest.config.js
├── .env                          # Variables d'env (PORT, etc.)
└── node_modules/
```

---

## 🗄️ Base de Données (SQLite)

**Fichier :** `backend/ecommerce.db`

### Table: products
```sql
CREATE TABLE products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  description TEXT,
  price REAL NOT NULL,
  stock INTEGER NOT NULL DEFAULT 0,
  image_url TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
)
```

**Données initiales (6 produits) :**
| id | name | description | price | stock |
|----|------|-------------|-------|-------|
| 1 | Laptop Pro | High-performance laptop | 1299.99 | 10 |
| 2 | Wireless Mouse | Ergonomic wireless mouse | 29.99 | 50 |
| 3 | USB-C Cable | High-speed USB-C cable | 12.99 | 100 |
| 4 | 4K Monitor | 27-inch 4K monitor | 399.99 | 15 |
| 5 | Mechanical Keyboard | RGB mechanical keyboard | 89.99 | 30 |
| 6 | Webcam HD | 1080p HD webcam | 59.99 | 25 |

### Table: cart_items
```sql
CREATE TABLE cart_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  session_id TEXT NOT NULL,
  product_id INTEGER NOT NULL,
  quantity INTEGER NOT NULL,
  price REAL NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (product_id) REFERENCES products(id)
)
```

### Table: orders
```sql
CREATE TABLE orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  session_id TEXT NOT NULL,
  total_amount REAL NOT NULL,
  payment_status TEXT DEFAULT 'pending',
  payment_method TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
)
```

### Table: order_items
```sql
CREATE TABLE order_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_id INTEGER NOT NULL,
  product_id INTEGER NOT NULL,
  quantity INTEGER NOT NULL,
  price REAL NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id),
  FOREIGN KEY (product_id) REFERENCES products(id)
)
```

---

## 🔗 API Endpoints

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| GET | `/api/products` | Lister tous les produits |
| GET | `/api/products/:id` | Obtenir détail produit |
| POST | `/api/products` | Créer nouveau produit |
| GET | `/api/cart/:sessionId` | Récupérer panier pour session |
| POST | `/api/cart/:sessionId/add` | Ajouter article au panier |
| DELETE | `/api/cart/:sessionId/remove/:productId` | Supprimer article panier |
| PUT | `/api/cart/:sessionId/update/:productId` | Mettre à jour quantité |
| DELETE | `/api/cart/:sessionId/clear` | Vider panier |
| POST | `/api/payment/process` | Traiter paiement (créer commande) |
| GET | `/api/payment/:paymentId` | Obtenir statut paiement |
| GET | `/api/health` | Health check serveur |

---

## 📊 Flux d'utilisation (Use Case)

### 1. Utilisateur arrive sur le site
1. Frontend génère unique `sessionId` → localStorage
2. Charge la page Catalog
3. API appelle `GET /api/products` → affiche 6 produits

### 2. Utilisateur ajoute au panier
1. Clique "Add to Cart" sur produit (ex. Keyboard $89.99)
2. Frontend envoie `POST /api/cart/:sessionId/add`
   - `{ productId: 5, quantity: 2 }`
3. Backend insère dans `cart_items` + retourne succès
4. Frontend met à jour état local (items compte)
5. Badge panier passe de 0 à 1 (un article)

### 3. Utilisateur procède au paiement
1. Clique "Checkout"
2. Frontend envoie `POST /api/payment/process`
   - `{ sessionId, amount: 249.97, items: [...] }`
3. Backend :
   - Crée commande dans `orders` table (retourne ID)
   - Crée lignes dans `order_items`
   - Décrémente stocks dans `products`
   - Vide panier (`cart_items`) pour cette session
4. Frontend affiche succès avec Order ID
5. Nouveau `sessionId` généré pour prochain achat

---

## 🚀 Installation & Démarrage

### Installation
```bash
# Backend
cd backend
npm install

# Frontend (dans un autre terminal)
cd frontend
npm install
```

### Démarrage
```bash
# Terminal 1 : Backend (port 5000)
cd backend
npm run dev

# Terminal 2 : Frontend (port 3000)
cd frontend
npm start

# Ouvrir navigateur
# http://localhost:3000
```

---

## 📦 Dépendances principales

### Backend
- express v4.18
- sqlite3 v5.1
- cors v2.8
- jest v29
- supertest v6
- nodemon v2

### Frontend
- react v18.2
- react-router-dom v6
- axios v1
- react-testing-library
- jest

---

## 🧪 Tests

### Backend
```bash
cd backend
npm test
```

### Frontend
```bash
cd frontend
npm test
```

---

## 🔒 Sécurité

### Implémentée
- ✅ Requêtes paramétrées (prévention SQL injection)
- ✅ CORS configuré
- ✅ Validation des données en entrée
- ✅ Gestion d'erreurs appropriée

### À améliorer pour production
- ❌ Authentification utilisateur
- ❌ JWT ou sessions sécurisées
- ❌ Rate limiting
- ❌ HTTPS/TLS
- ❌ Vrai fournisseur de paiement

---

**FIN DE SPÉCIFICATION**
