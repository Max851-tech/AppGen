const { getDatabase } = require('../database/db');

class Order {
  static create(sessionId, totalAmount, items) {
    return new Promise((resolve, reject) => {
      const db = getDatabase();
      
      db.run(
        'INSERT INTO orders (session_id, total_amount, payment_status) VALUES (?, ?, ?)',
        [sessionId, totalAmount, 'completed'],
        function(err) {
          if (err) {
            reject(err);
          } else {
            const orderId = this.lastID;
            
            // Insert order items
            let itemsInserted = 0;
            items.forEach(item => {
              db.run(
                'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)',
                [orderId, item.product_id, item.quantity, item.price],
                function(err) {
                  if (err) reject(err);
                  itemsInserted++;
                  if (itemsInserted === items.length) {
                    resolve({ id: orderId, sessionId, totalAmount });
                  }
                }
              );
            });
          }
        }
      );
    });
  }

  static getBySessionId(sessionId) {
    return new Promise((resolve, reject) => {
      const db = getDatabase();
      db.all(`
        SELECT o.*, 
               GROUP_CONCAT(json_object('product_id', oi.product_id, 'quantity', oi.quantity, 'price', oi.price)) as items
        FROM orders o
        LEFT JOIN order_items oi ON o.id = oi.order_id
        WHERE o.session_id = ?
        GROUP BY o.id
      `, [sessionId], (err, rows) => {
        if (err) reject(err);
        else resolve(rows || []);
      });
    });
  }

  static getById(orderId) {
    return new Promise((resolve, reject) => {
      const db = getDatabase();
      db.get('SELECT * FROM orders WHERE id = ?', [orderId], (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });
  }
}

module.exports = Order;
