const { getDatabase } = require('../database/db');

class Product {
  static getAll() {
    return new Promise((resolve, reject) => {
      const db = getDatabase();
      db.all('SELECT * FROM products', (err, rows) => {
        if (err) reject(err);
        else resolve(rows || []);
      });
    });
  }

  static getById(id) {
    return new Promise((resolve, reject) => {
      const db = getDatabase();
      db.get('SELECT * FROM products WHERE id = ?', [id], (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });
  }

  static create(product) {
    return new Promise((resolve, reject) => {
      const db = getDatabase();
      const { name, description, price, stock, image_url } = product;
      db.run(
        'INSERT INTO products (name, description, price, stock, image_url) VALUES (?, ?, ?, ?, ?)',
        [name, description, price, stock, image_url],
        function(err) {
          if (err) reject(err);
          else resolve({ id: this.lastID, ...product });
        }
      );
    });
  }

  static updateStock(id, quantity) {
    return new Promise((resolve, reject) => {
      const db = getDatabase();
      db.run(
        'UPDATE products SET stock = stock - ? WHERE id = ?',
        [quantity, id],
        function(err) {
          if (err) reject(err);
          else resolve({ changes: this.changes });
        }
      );
    });
  }
}

module.exports = Product;
