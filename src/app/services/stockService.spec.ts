import { TestBed } from '@angular/core/testing';
import { StockService } from './stockService';
import { Stock } from '../interfaces/stock.interface';

describe('StockService', () => {
  let service: StockService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StockService);
    localStorage.clear();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should initialize with empty stock list', () => {
    expect(service.stocklist()).toEqual([]);
  });

  it('should add a stock item', () => {
    const newStock: Stock = {
      id: 1,
      name: 'Test Product',
      cuantity: 10
    };

    service.addStock(newStock);

    expect(service.stocklist().length).toBe(1);
    expect(service.stocklist()[0]).toEqual(newStock);
  });

  it('should update a stock item', () => {
    const stock: Stock = {
      id: 1,
      name: 'Original Product',
      cuantity: 5
    };

    service.addStock(stock);

    const updatedStock: Stock = {
      id: 1,
      name: 'Updated Product',
      cuantity: 15
    };

    service.updateStock(updatedStock);

    const result = service.getStockById(1);
    expect(result?.name).toBe('Updated Product');
    expect(result?.cuantity).toBe(15);
  });

  it('should delete a stock item', () => {
    const stock1: Stock = { id: 1, name: 'Product 1', cuantity: 10 };
    const stock2: Stock = { id: 2, name: 'Product 2', cuantity: 20 };

    service.addStock(stock1);
    service.addStock(stock2);

    expect(service.stocklist().length).toBe(2);

    service.deleteStock(1);

    expect(service.stocklist().length).toBe(1);
    expect(service.getStockById(1)).toBeUndefined();
    expect(service.getStockById(2)).toBeDefined();
  });

  it('should get stock by id', () => {
    const stock: Stock = {
      id: 123,
      name: 'Test Product',
      cuantity: 50
    };

    service.addStock(stock);

    const result = service.getStockById(123);
    expect(result).toEqual(stock);
  });

  it('should return undefined for non-existent stock id', () => {
    const result = service.getStockById(999);
    expect(result).toBeUndefined();
  });

  it('should save stock to localStorage', (done) => {
    const stock: Stock = {
      id: 1,
      name: 'Test Product',
      cuantity: 10
    };

    service.addStock(stock);

    // Wait for effect to run
    setTimeout(() => {
      const savedStock = localStorage.getItem('stock');
      expect(savedStock).toBeTruthy();
      
      const parsedStock = JSON.parse(savedStock!);
      expect(parsedStock).toEqual([stock]);
      done();
    }, 100);
  });
});
