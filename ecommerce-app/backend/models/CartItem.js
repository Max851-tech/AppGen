const { getDatabase } = require('../database/db');

class CartItem {
  static getBySessionId(sessionId) {
    return new Promise((resolve, reject) => {
      const db = getDatabase();
      db.all(`
        SELECT ci.*, p.name, p.description, p.image_url 
        FROM cart_items ci
        JOIN products p ON ci.product_id = p.id
        WHERE ci.session_id = ?
      `, [sessionId], (err, rows) => {
        if (err) reject(err);
        else resolve(rows || []);
      });
    });
  }

  static addItem(sessionId, productId, quantity, price) {
    return new Promise((resolve, reject) => {
      const db = getDatabase();
      
      // Check if item already exists
      db.get(
        'SELECT id, quantity FROM cart_items WHERE session_id = ? AND product_id = ?',
        [sessionId, productId],
        (err, row) => {
          if (err) {
            reject(err);
          } else if (row) {
            // Update quantity
            db.run(
              'UPDATE cart_items SET quantity = quantity + ? WHERE id = ?',
              [quantity, row.id],
              function(err) {
                if (err) reject(err);
                else resolve({ id: row.id, quantity: row.quantity + quantity });
              }
            );
          } else {
            // Insert new item
            db.run(
              'INSERT INTO cart_items (session_id, product_id, quantity, price) VALUES (?, ?, ?, ?)',
              [sessionId, productId, quantity, price],
              function(err) {
                if (err) reject(err);
                else resolve({ id: this.lastID, quantity });
              }
            );
          }
        }
      );
    });
  }

  static removeItem(sessionId, productId) {
    return new Promise((resolve, reject) => {
      const db = getDatabase();
      db.run(
        'DELETE FROM cart_items WHERE session_id = ? AND product_id = ?',
        [sessionId, productId],
        function(err) {
          if (err) reject(err);
          else resolve({ deleted: this.changes });
        }
      );
    });
  }

  static clearCart(sessionId) {
    return new Promise((resolve, reject) => {
      const db = getDatabase();
      db.run(
        'DELETE FROM cart_items WHERE session_id = ?',
        [sessionId],
        function(err) {
          if (err) reject(err);
          else resolve({ cleared: this.changes });
        }
      );
    });
  }

  static updateQuantity(sessionId, productId, quantity) {
    return new Promise((resolve, reject) => {
      const db = getDatabase();
      if (quantity <= 0) {
        this.removeItem(sessionId, productId).then(resolve).catch(reject);
      } else {
        db.run(
          'UPDATE cart_items SET quantity = ? WHERE session_id = ? AND product_id = ?',
          [quantity, sessionId, productId],
          function(err) {
            if (err) reject(err);
            else resolve({ updated: this.changes });
          }
        );
      }
    });
  }
}

module.exports = CartItem;
