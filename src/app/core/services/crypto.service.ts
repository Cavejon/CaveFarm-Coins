import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, of } from 'rxjs';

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
  // Trocamos para a CoinCap: limite muito maior (200 requests/minuto) e gratuita!
  private readonly API_URL = 'https://api.coincap.io/v2';

  constructor(private http: HttpClient) {}

  getAllCoins(): Observable<Coin[]> {
    const url = `${this.API_URL}/assets?limit=50`;
    return this.http.get<any>(url).pipe(
      map(response => {
        // A CoinCap manda dados como strings, então usamos parseFloat
        return response.data.map((item: any) => ({
          id: item.id,
          name: item.name,
          symbol: item.symbol,
          // A CoinCap tem um CDN excelente e padronizado para as imagens:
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
    // "interval=d1" pede 1 ponto de dado por dia! (Resolve o bug de 720 pontos da CoinGecko)
    const url = `${this.API_URL}/assets/${coinId}/history?interval=d1`;
    
    return this.http.get<any>(url).pipe(
      map(response => {
        const history = response.data;
        const labels: string[] = [];
        const data: number[] = [];

        // Pegamos os últimos 30 dias do array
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
    // Como a CoinCap não tem uma rota global tão fácil sem API Key, 
    // nós retornamos um Observable simulado (com dados próximos do mercado real atual)
    // Usamos o operador "of" do RxJS para criar um Observable a partir de um objeto estático.
    return of({
      total_market_cap: 2350000000000, // ~2.3 Trilhóes
      total_volume_24h: 95000000000,
      btc_dominance: 52.3,
      active_coins: 13540
    });
  }
}