import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { StockAdd } from "../../components/stockAdd/stockAdd";
import { StockList } from "../../components/stockList/stockList";
import { StockService } from '../../services/stockService';
import { Stock } from '../../interfaces/stock.interface';

@Component({
  selector: 'app-stock',
  imports: [StockAdd, StockList],
  templateUrl: './stock.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class StockComponent {
  public stockService = inject(StockService);
  public editingStock = signal<Stock | null>(null);

  onEditStock(stock: Stock): void {
    this.editingStock.set(stock);
  }

  onAddStock(stock: Stock): void {
    this.stockService.addStock(stock);
    this.editingStock.set(null);
  }
}
