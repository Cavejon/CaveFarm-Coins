import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CryptoService, Coin, MarketStats } from '../../core/services/crypto.service';

import { HomeHeroComponent } from './components/home-hero/home-hero.component';
import { HomeChartComponent } from './components/home-chart/home-chart.component';
import { HomeGridComponent } from './components/home-grid/home-grid.component';
import { HomeAboutComponent } from './components/home-about/home-about.component';

@Component({
  selector: 'app-home',
  imports: [
    CommonModule,
    HomeHeroComponent,
    HomeChartComponent,
    HomeGridComponent,
    HomeAboutComponent
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  topCoins: Coin[] = [];
  allCoins: Coin[] = [];
  filteredCoins: Coin[] = [];
  marketStats: MarketStats | null = null;
  
  chartCoins: { id: string; name: string; symbol: string }[] = [];
  selectedCoinId = 'bitcoin';
  chartData: { labels: string[]; data: number[] } | null = null;

  searchTerm = '';

  constructor(private cryptoService: CryptoService) {}

  ngOnInit(): void {
    // 5. ASSINANDO OS DADOS (SUBSCRIBE)
    this.cryptoService.getAllCoins().subscribe({
      next: (coins) => {
        // Isso só executa quando a API responde!
        this.allCoins = coins;
        this.filteredCoins = [...coins];
        this.topCoins = coins.slice(0, 3);
        this.chartCoins = coins.slice(0, 6).map(c => ({ id: c.id, name: c.name, symbol: c.symbol }));
        
        this.updateChartData();
      },
      error: (err) => console.error('Erro ao buscar moedas:', err)
    });

    this.cryptoService.getMarketStats().subscribe({
      next: (stats) => this.marketStats = stats,
      error: (err) => console.error('Erro nas estatísticas globais:', err)
    });
  }

  scrollToChart(): void {
    document.getElementById('chart')?.scrollIntoView({ behavior: 'smooth' });
  }

  onSearch(term: string): void {
    this.searchTerm = term.toLowerCase();
    this.filteredCoins = this.allCoins.filter(
      c => c.name.toLowerCase().includes(this.searchTerm) || c.symbol.toLowerCase().includes(this.searchTerm)
    );
  }

  onCoinSelect(coinId: string): void {
    this.selectedCoinId = coinId;
    this.updateChartData();
  }

  private updateChartData(): void {
    this.cryptoService.getChartData(this.selectedCoinId).subscribe({
      next: (data) => this.chartData = data,
      error: (err) => console.error('Erro no gráfico:', err)
    });
  }
}
