import { renderHook, act, waitFor } from '@testing-library/react';
import { useProducts } from '../hooks/useProducts';

// Mock the api module
jest.mock('../api', () => ({
  productService: {
    getAll: jest.fn().mockResolvedValue({
      data: [
        { id: 1, name: 'Product 1', price: 99.99, stock: 10, description: 'Test product', image_url: 'test.jpg' }
      ]
    })
  }
}));

describe('useProducts Hook', () => {
  test('should fetch products on mount', async () => {
    const { result } = renderHook(() => useProducts());

    expect(result.current.loading).toBe(true);

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.products).toHaveLength(1);
    expect(result.current.products[0].name).toBe('Product 1');
  });

  test('should handle errors', async () => {
    const { productService } = require('../api');
    productService.getAll.mockRejectedValueOnce(new Error('API Error'));

    const { result } = renderHook(() => useProducts());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.error).toBeTruthy();
  });
});
