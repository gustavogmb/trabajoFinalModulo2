import { ChangeDetectionStrategy, Component, inject, input, output, signal } from '@angular/core';
import { Stock } from '../../interfaces/stock.interface';
import { StockService } from '../../services/stockService';

@Component({
  selector: 'stock-list',
  imports: [],
  templateUrl: './stockList.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StockList {
  stockTitle = signal<string>('Listado del stock');
  stockList = input.required<Stock[]>();
  
  private stockService = inject(StockService);
  
  onEditStock = output<Stock>();

  onDelete(id: number): void {
    if (confirm('¿Está seguro que desea eliminar este stock?')) {
      this.stockService.deleteStock(id);
    }
  }

  onEdit(stock: Stock): void {
    this.onEditStock.emit(stock);
  }
}
