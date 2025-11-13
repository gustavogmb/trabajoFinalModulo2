import { ChangeDetectionStrategy, Component, effect, inject, input, output, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Stock } from '../../interfaces/stock.interface';
import { CommonModule } from '@angular/common';
import { StockService } from '../../services/stockService';

@Component({
  selector: 'stock-add',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './stockAdd.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StockAdd {
  private fb = inject(FormBuilder);
  private stockService = inject(StockService);

  stockAddTitle = signal<string>("Agregar stock");
  editingStock = input<Stock | null>(null);

  OnNewStock = output<Stock>();

  public stockForm: FormGroup;

  constructor() {
    this.stockForm = this.fb.group({
      id: [0],
      name: ['', [Validators.required, Validators.minLength(3)]],
      cuantity: [0, [Validators.required, Validators.min(0)]]
    });

    // Effect to update form when editing
    effect(() => {
      const stock = this.editingStock();
      if (stock) {
        this.stockAddTitle.set('Editar stock');
        this.stockForm.patchValue(stock);
      } else {
        this.stockAddTitle.set('Agregar stock');
        this.resetForm();
      }
    });
  }

  onSubmit(): void {
    if (this.stockForm.valid) {
      const stockData: Stock = this.stockForm.value;
      
      if (stockData.id && stockData.id > 0) {
        // Update existing stock
        this.stockService.updateStock(stockData);
      } else {
        // Add new stock
        const newStock: Stock = {
          ...stockData,
          id: Date.now() // Generate unique ID
        };
        this.OnNewStock.emit(newStock);
      }
      
      this.resetForm();
    } else {
      // Mark all fields as touched to show validation errors
      Object.keys(this.stockForm.controls).forEach(key => {
        this.stockForm.get(key)?.markAsTouched();
      });
    }
  }

  resetForm(): void {
    this.stockForm.reset({
      id: 0,
      name: '',
      cuantity: 0
    });
    this.stockAddTitle.set('Agregar stock');
  }

  getErrorMessage(fieldName: string): string {
    const control = this.stockForm.get(fieldName);

    if (control?.hasError('required')) {
      return `${fieldName} es requerido`;
    }

    if (control?.hasError('minlength')) {
      const minLength = control.errors?.['minlength'].requiredLength;
      return `${fieldName} debe tener al menos ${minLength} caracteres`;
    }

    if (control?.hasError('min')) {
      return `${fieldName} debe ser mayor o igual a 0`;
    }

    return '';
  }

  isFieldInvalid(fieldName: string): boolean {
    const control = this.stockForm.get(fieldName);
    return !!(control?.invalid && control?.touched);
  }
}
