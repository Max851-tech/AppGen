const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const DB_PATH = path.resolve(__dirname, '../ecommerce.db');

let db = null;

const initializeDatabase = () => {
  return new Promise((resolve, reject) => {
    db = new sqlite3.Database(DB_PATH, (err) => {
      if (err) {
        console.error('Error opening database:', err);
        reject(err);
      } else {
        console.log('✅ Connected to SQLite database at:', DB_PATH);
        createTables();
        resolve(db);
      }
    });
  });
};

const createTables = () => {
  db.serialize(() => {
    // Products table
    db.run(`
      CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        description TEXT,
        price REAL NOT NULL,
        stock INTEGER NOT NULL DEFAULT 0,
        image_url TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Cart items table
    db.run(`
      CREATE TABLE IF NOT EXISTS cart_items (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        session_id TEXT NOT NULL,
        product_id INTEGER NOT NULL,
        quantity INTEGER NOT NULL,
        price REAL NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (product_id) REFERENCES products(id)
      )
    `);

    // Orders table
    db.run(`
      CREATE TABLE IF NOT EXISTS orders (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        session_id TEXT NOT NULL,
        total_amount REAL NOT NULL,
        payment_status TEXT DEFAULT 'pending',
        payment_method TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Order items table
    db.run(`
      CREATE TABLE IF NOT EXISTS order_items (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        order_id INTEGER NOT NULL,
        product_id INTEGER NOT NULL,
        quantity INTEGER NOT NULL,
        price REAL NOT NULL,
        FOREIGN KEY (order_id) REFERENCES orders(id),
        FOREIGN KEY (product_id) REFERENCES products(id)
      )
    `, () => {
      // After all tables are created, check and insert sample products
      db.get('SELECT COUNT(*) as count FROM products', (err, row) => {
        if (err) {
          console.error('Error checking products:', err);
          return;
        }
        
        const count = row ? row.count : 0;
        console.log(`📦 Current products in database: ${count}`);
        
        if (count === 0) {
          insertSampleProducts();
        }
      });
    });
  });
};

const insertSampleProducts = () => {
  const sampleProducts = [
    { name: 'Laptop Pro', description: 'High-performance laptop', price: 1299.99, stock: 10 },
    { name: 'Wireless Mouse', description: 'Ergonomic wireless mouse', price: 29.99, stock: 50 },
    { name: 'USB-C Cable', description: 'High-speed USB-C cable', price: 12.99, stock: 100 },
    { name: '4K Monitor', description: '27-inch 4K monitor', price: 399.99, stock: 15 },
    { name: 'Mechanical Keyboard', description: 'RGB mechanical keyboard', price: 89.99, stock: 30, image_url: '/images/keyboard1.jpg' },
    { name: 'Webcam HD', description: '1080p HD webcam', price: 59.99, stock: 25 }
  ];

  let inserted = 0;
  sampleProducts.forEach(product => {
    db.run(
      'INSERT INTO products (name, description, price, stock) VALUES (?, ?, ?, ?)',
      [product.name, product.description, product.price, product.stock],
      function(err) {
        if (err) {
          console.error('Error inserting product:', err);
        } else {
          inserted++;
          console.log(`✅ Inserted: ${product.name} (ID: ${this.lastID})`);
          if (inserted === sampleProducts.length) {
            console.log(`✅ All ${inserted} sample products inserted successfully!`);
          }
        }
      }
    );
  });
};

const getDatabase = () => db;

module.exports = {
  initializeDatabase,
  getDatabase
};
