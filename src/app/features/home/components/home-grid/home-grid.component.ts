import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Coin } from '../../../../core/services/crypto.service';

@Component({
  selector: 'app-home-grid',
  imports: [CommonModule],
  templateUrl: './home-grid.component.html',
  styleUrl: './home-grid.component.scss'
})
export class HomeGridComponent {
  @Input() coins: Coin[] = [];
  @Input() searchTerm = '';
  
  @Output() search = new EventEmitter<string>();

  onSearchInput(event: Event): void {
    const term = (event.target as HTMLInputElement).value;
    this.search.emit(term);
  }

  formatPrice(price: number): string {
    if (price >= 1) {
      return price.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }
    return price.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 4 });
  }

  formatMarketCap(value: number): string {
    if (value >= 1e12) return `$${(value / 1e12).toFixed(2)}T`;
    if (value >= 1e9) return `$${(value / 1e9).toFixed(2)}B`;
    if (value >= 1e6) return `$${(value / 1e6).toFixed(2)}M`;
    return `$${value.toLocaleString()}`;
  }
}
