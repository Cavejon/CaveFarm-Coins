import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Coin, MarketStats } from '../../../../core/services/crypto.service';

@Component({
  selector: 'app-home-hero',
  imports: [CommonModule],
  templateUrl: './home-hero.component.html',
  styleUrl: './home-hero.component.scss'
})
export class HomeHeroComponent {
  /* Recebe os dados do componente Pai (HomeComponent) */
  @Input() topCoins: Coin[] = [];
  @Input() marketStats: MarketStats | null = null;
  
  /* Avisa o pai quando clicar no botão */
  @Output() explore = new EventEmitter<void>();

  onExploreClick(): void {
    this.explore.emit(); // "Grita" pro pai que o botão foi clicado
  }

  /* Funções auxiliares de formatação exclusivas deste componente */
  formatPrice(price: number): string {
    if (price >= 1) {
      return price.toLocaleString('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });
    }
    return price.toLocaleString('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 4,
    });
  }

  formatMarketCap(value: number): string {
    if (value >= 1e12) return `$${(value / 1e12).toFixed(2)}T`;
    if (value >= 1e9) return `$${(value / 1e9).toFixed(2)}B`;
    if (value >= 1e6) return `$${(value / 1e6).toFixed(2)}M`;
    return `$${value.toLocaleString()}`;
  }
}
