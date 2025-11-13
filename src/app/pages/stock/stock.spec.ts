import { ComponentFixture, TestBed } from '@angular/core/testing';
import StockComponent from './stock';
import { StockService } from '../../services/stockService';
import { Stock } from '../../interfaces/stock.interface';

describe('Stock Component', () => {
  let component: StockComponent;
  let fixture: ComponentFixture<StockComponent>;
  let stockService: StockService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StockComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(StockComponent);
    component = fixture.componentInstance;
    stockService = TestBed.inject(StockService);
    
    localStorage.clear();
    fixture.detectChanges();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should inject StockService', () => {
    expect(component.stockService).toBeTruthy();
    expect(component.stockService).toBeInstanceOf(StockService);
  });

  it('should initialize with null editingStock', () => {
    expect(component.editingStock()).toBeNull();
  });

  it('should set editingStock when onEditStock is called', () => {
    const testStock: Stock = {
      id: 1,
      name: 'Test Product',
      cuantity: 10
    };

    component.onEditStock(testStock);

    expect(component.editingStock()).toEqual(testStock);
  });

  it('should add stock through service when onAddStock is called', () => {
    spyOn(stockService, 'addStock');

    const newStock: Stock = {
      id: 1,
      name: 'New Product',
      cuantity: 20
    };

    component.onAddStock(newStock);

    expect(stockService.addStock).toHaveBeenCalledWith(newStock);
  });

  it('should reset editingStock to null after adding stock', () => {
    const testStock: Stock = {
      id: 1,
      name: 'Test Product',
      cuantity: 10
    };

    component.onEditStock(testStock);
    expect(component.editingStock()).toEqual(testStock);

    component.onAddStock(testStock);
    expect(component.editingStock()).toBeNull();
  });

  it('should access stocklist from service', () => {
    const mockStock: Stock = {
      id: 1,
      name: 'Product',
      cuantity: 5
    };

    stockService.addStock(mockStock);

    expect(component.stockService.stocklist().length).toBeGreaterThan(0);
    expect(component.stockService.stocklist()).toContain(mockStock);
  });
});
