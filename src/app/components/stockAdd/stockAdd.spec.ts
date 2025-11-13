import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { StockAdd } from './stockAdd';
import { StockService } from '../../services/stockService';
import { Stock } from '../../interfaces/stock.interface';

describe('StockAdd', () => {
  let component: StockAdd;
  let fixture: ComponentFixture<StockAdd>;
  let stockService: StockService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StockAdd, ReactiveFormsModule]
    }).compileComponents();

    fixture = TestBed.createComponent(StockAdd);
    component = fixture.componentInstance;
    stockService = TestBed.inject(StockService);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize form with empty values', () => {
    expect(component.stockForm.value).toEqual({
      id: 0,
      name: '',
      cuantity: 0
    });
  });

  it('should validate required fields', () => {
    const nameControl = component.stockForm.get('name');
    const cuantityControl = component.stockForm.get('cuantity');

    nameControl?.setValue('');
    cuantityControl?.setValue(null);

    expect(nameControl?.hasError('required')).toBeTruthy();
    expect(component.stockForm.valid).toBeFalsy();
  });

  it('should validate minimum length for name', () => {
    const nameControl = component.stockForm.get('name');
    nameControl?.setValue('ab');

    expect(nameControl?.hasError('minlength')).toBeTruthy();
    expect(component.stockForm.valid).toBeFalsy();
  });

  it('should validate minimum value for cuantity', () => {
    const cuantityControl = component.stockForm.get('cuantity');
    cuantityControl?.setValue(-1);

    expect(cuantityControl?.hasError('min')).toBeTruthy();
  });

  it('should emit OnNewStock when form is valid and adding new stock', () => {
    let emittedStock: Stock | undefined;

    component.OnNewStock.subscribe((stock: Stock) => {
      emittedStock = stock;
    });

    component.stockForm.setValue({
      id: 0,
      name: 'Test Product',
      cuantity: 10
    });

    component.onSubmit();

    expect(emittedStock).toBeDefined();
    expect(emittedStock?.name).toBe('Test Product');
    expect(emittedStock?.cuantity).toBe(10);
  });

  it('should call updateStock service when editing existing stock', () => {
    spyOn(stockService, 'updateStock');

    component.stockForm.setValue({
      id: 1,
      name: 'Updated Product',
      cuantity: 20
    });

    component.onSubmit();

    expect(stockService.updateStock).toHaveBeenCalledWith({
      id: 1,
      name: 'Updated Product',
      cuantity: 20
    });
  });

  it('should reset form after successful submission', () => {
    component.stockForm.setValue({
      id: 0,
      name: 'Test Product',
      cuantity: 10
    });

    component.onSubmit();

    expect(component.stockForm.value).toEqual({
      id: 0,
      name: '',
      cuantity: 0
    });
  });

  it('should mark fields as touched when form is invalid on submit', () => {
    component.stockForm.setValue({
      id: 0,
      name: '',
      cuantity: 0
    });

    component.onSubmit();

    expect(component.stockForm.get('name')?.touched).toBeTruthy();
  });

  it('should return correct error message for required field', () => {
    const nameControl = component.stockForm.get('name');
    nameControl?.setValue('');
    nameControl?.markAsTouched();

    const errorMessage = component.getErrorMessage('name');
    expect(errorMessage).toBe('name es requerido');
  });

  it('should check if field is invalid', () => {
    const nameControl = component.stockForm.get('name');
    nameControl?.setValue('');
    nameControl?.markAsTouched();

    expect(component.isFieldInvalid('name')).toBeTruthy();
  });

  it('should update title when editing stock', () => {
    fixture.componentRef.setInput('editingStock', {
      id: 1,
      name: 'Test Product',
      cuantity: 10
    });

    fixture.detectChanges();

    expect(component.stockAddTitle()).toBe('Editar stock');
  });
});
