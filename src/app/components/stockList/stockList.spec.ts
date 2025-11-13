import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StockList } from './stockList';
import { StockService } from '../../services/stockService';
import { Stock } from '../../interfaces/stock.interface';

describe('StockList', () => {
  let component: StockList;
  let fixture: ComponentFixture<StockList>;
  let stockService: StockService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StockList]
    }).compileComponents();

    fixture = TestBed.createComponent(StockList);
    component = fixture.componentInstance;
    stockService = TestBed.inject(StockService);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display stock list title', () => {
    expect(component.stockTitle()).toBe('Listado del stock');
  });

  it('should emit onEditStock when edit button is clicked', () => {
    const testStock: Stock = {
      id: 1,
      name: 'Test Product',
      cuantity: 10
    };

    let emittedStock: Stock | undefined;

    component.onEditStock.subscribe((stock: Stock) => {
      emittedStock = stock;
    });

    component.onEdit(testStock);

    expect(emittedStock).toEqual(testStock);
  });

  it('should call deleteStock on service when delete is confirmed', () => {
    spyOn(window, 'confirm').and.returnValue(true);
    spyOn(stockService, 'deleteStock');

    component.onDelete(1);

    expect(window.confirm).toHaveBeenCalledWith('¿Está seguro que desea eliminar este stock?');
    expect(stockService.deleteStock).toHaveBeenCalledWith(1);
  });

  it('should not call deleteStock when delete is cancelled', () => {
    spyOn(window, 'confirm').and.returnValue(false);
    spyOn(stockService, 'deleteStock');

    component.onDelete(1);

    expect(window.confirm).toHaveBeenCalled();
    expect(stockService.deleteStock).not.toHaveBeenCalled();
  });

  it('should render stock items', () => {
    const mockStockList: Stock[] = [
      { id: 1, name: 'Product 1', cuantity: 5 },
      { id: 2, name: 'Product 2', cuantity: 15 }
    ];

    fixture.componentRef.setInput('stockList', mockStockList);
    fixture.detectChanges();

    const compiled = fixture.nativeElement;
    const items = compiled.querySelectorAll('.list-group-item');

    expect(items.length).toBe(mockStockList.length);
  });

  it('should display empty message when no stocks', () => {
    fixture.componentRef.setInput('stockList', []);
    fixture.detectChanges();

    const compiled = fixture.nativeElement;
    const emptyMessage = compiled.querySelector('.text-muted');

    expect(emptyMessage?.textContent?.trim()).toBe('No hay items en el stock');
  });

  it('should apply danger class for low stock', () => {
    const mockStockList: Stock[] = [
      { id: 1, name: 'Low Stock Product', cuantity: 5 }
    ];

    fixture.componentRef.setInput('stockList', mockStockList);
    fixture.detectChanges();

    const compiled = fixture.nativeElement;
    const stockQuantity = compiled.querySelector('.text-danger');

    expect(stockQuantity).toBeTruthy();
  });

  it('should apply success class for adequate stock', () => {
    const mockStockList: Stock[] = [
      { id: 1, name: 'Adequate Stock Product', cuantity: 15 }
    ];

    fixture.componentRef.setInput('stockList', mockStockList);
    fixture.detectChanges();

    const compiled = fixture.nativeElement;
    const stockQuantity = compiled.querySelector('.text-success');

    expect(stockQuantity).toBeTruthy();
  });
});
