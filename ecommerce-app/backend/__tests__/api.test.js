const request = require('supertest');
const app = require('../index');

describe('Products API', () => {
  test('GET /api/products should return products', async () => {
    const response = await request(app)
      .get('/api/products')
      .expect(200);
    
    expect(Array.isArray(response.body)).toBe(true);
  });

  test('GET /api/products/:id should return a product', async () => {
    const response = await request(app)
      .get('/api/products/1')
      .expect(200);
    
    expect(response.body).toHaveProperty('id');
    expect(response.body).toHaveProperty('name');
    expect(response.body).toHaveProperty('price');
  });

  test('GET /api/products/:id with invalid id should return 404', async () => {
    await request(app)
      .get('/api/products/99999')
      .expect(404);
  });
});

describe('Cart API', () => {
  const sessionId = 'test-session-123';

  test('GET /api/cart/:sessionId should return cart items', async () => {
    const response = await request(app)
      .get(`/api/cart/${sessionId}`)
      .expect(200);
    
    expect(response.body).toHaveProperty('items');
    expect(response.body).toHaveProperty('total');
  });

  test('POST /api/cart/:sessionId/add should add item to cart', async () => {
    const response = await request(app)
      .post(`/api/cart/${sessionId}/add`)
      .send({ productId: 1, quantity: 1 })
      .expect(201);
    
    expect(response.body).toHaveProperty('id');
  });

  test('DELETE /api/cart/:sessionId/clear should clear cart', async () => {
    const response = await request(app)
      .delete(`/api/cart/${sessionId}/clear`)
      .expect(200);
    
    expect(response.body).toHaveProperty('cleared');
  });
});

describe('Payment API', () => {
  test('POST /api/payment/process should process payment', async () => {
    const sessionId = 'test-session-456';
    
    const response = await request(app)
      .post('/api/payment/process')
      .send({
        sessionId,
        amount: 99.99,
        items: [
          { product_id: 1, quantity: 1, price: 99.99 }
        ]
      })
      .expect(200);
    
    expect(response.body).toHaveProperty('success');
    expect(response.body.success).toBe(true);
    expect(response.body).toHaveProperty('orderId');
  });
});

describe('Health Check', () => {
  test('GET /api/health should return status', async () => {
    const response = await request(app)
      .get('/api/health')
      .expect(200);
    
    expect(response.body).toHaveProperty('status');
  });
});
