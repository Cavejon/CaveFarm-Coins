import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, map, of } from 'rxjs';

import { environment } from '../../../environments/environment';

export interface Coin {
  id: string;
  name: string;
  symbol: string;
  image: string;
  current_price: number;
  price_change_percentage_24h: number;
  market_cap: number;
  market_cap_rank: number;
  total_volume: number;
}

export interface MarketStats {
  total_market_cap: number;
  total_volume_24h: number;
  btc_dominance: number;
  active_coins: number;
}

@Injectable({ providedIn: 'root' })
export class CryptoService {
  private readonly API_URL = 'https://api.coincap.io/v2';
  
  // Lendo a chave de forma segura do arquivo de ambientes (que não vai pro GitHub!)
  private readonly API_KEY = environment.coinCapApiKey;

  constructor(private http: HttpClient) {}

  // Criamos este método auxiliar para injetar o header de Autorização
  private get requestOptions() {
    return {
      headers: new HttpHeaders({
        'Authorization': `Bearer ${this.API_KEY}`,
        'Accept': 'application/json'
      })
    };
  }

  getAllCoins(): Observable<Coin[]> {
    const url = `${this.API_URL}/assets?limit=50`;
    
    // Passamos o requestOptions como segundo parâmetro do GET
    return this.http.get<any>(url, this.requestOptions).pipe(
      map(response => {
        return response.data.map((item: any) => ({
          id: item.id,
          name: item.name,
          symbol: item.symbol,
          image: `https://assets.coincap.io/assets/icons/${item.symbol.toLowerCase()}@2x.png`,
          current_price: parseFloat(item.priceUsd),
          price_change_percentage_24h: parseFloat(item.changePercent24Hr),
          market_cap: parseFloat(item.marketCapUsd),
          market_cap_rank: parseInt(item.rank, 10),
          total_volume: parseFloat(item.volumeUsd24Hr)
        }));
      })
    );
  }

  getChartData(coinId: string): Observable<{ labels: string[]; data: number[] }> {
    const url = `${this.API_URL}/assets/${coinId}/history?interval=d1`;
    
    // Passamos o requestOptions aqui também
    return this.http.get<any>(url, this.requestOptions).pipe(
      map(response => {
        const history = response.data;
        const labels: string[] = [];
        const data: number[] = [];

        const last30Days = history.slice(-30);

        last30Days.forEach((item: any) => {
          const date = new Date(item.time);
          labels.push(date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' }));
          data.push(parseFloat(item.priceUsd));
        });

        return { labels, data };
      })
    );
  }

  getMarketStats(): Observable<MarketStats> {
    return of({
      total_market_cap: 2350000000000, 
      total_volume_24h: 95000000000,
      btc_dominance: 52.3,
      active_coins: 13540
    });
  }
}