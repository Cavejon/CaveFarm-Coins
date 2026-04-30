import { Component, Input, Output, EventEmitter, ViewChild, ElementRef, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home-chart',
  imports: [CommonModule],
  templateUrl: './home-chart.component.html',
  styleUrl: './home-chart.component.scss'
})
export class HomeChartComponent implements OnChanges {
  @Input() chartCoins: { id: string; name: string; symbol: string }[] = [];
  @Input() selectedCoinId = '';
  @Input() chartData: { labels: string[]; data: number[] } | null = null;
  
  @Output() selectCoin = new EventEmitter<string>();

  @ViewChild('chartCanvas') chartCanvas!: ElementRef<HTMLCanvasElement>;

  /* Toda vez que o pai mudar os dados (chartData), redesenhamos o gráfico! */
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['chartData'] && this.chartData) {
      setTimeout(() => this.renderChart(), 0);
    }
  }

  onCoinSelect(coinId: string): void {
    this.selectCoin.emit(coinId);
  }

  /* ── Lógica de desenho isolada no Filho ── */
  renderChart(): void {
    if (!this.chartData) return;
    const canvas = this.chartCanvas?.nativeElement;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { labels, data } = this.chartData;
    console.log('quantidade de pontos: ', labels.length);

    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const W = rect.width;
    const H = rect.height;
    const pad = { top: 20, right: 20, bottom: 40, left: 65 };
    const cW = W - pad.left - pad.right;
    const cH = H - pad.top - pad.bottom;

    ctx.clearRect(0, 0, W, H);

    const minV = Math.min(...data) * 0.995;
    const maxV = Math.max(...data) * 1.005;
    const range = maxV - minV;

    ctx.strokeStyle = 'rgba(124, 58, 237, 0.08)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const y = pad.top + (cH / 4) * i;
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(W - pad.right, y);
      ctx.stroke();

      const val = maxV - (range / 4) * i;
      ctx.fillStyle = 'rgba(255,255,255,0.35)';
      ctx.font = '11px "DM Sans", sans-serif';
      ctx.textAlign = 'right';

      let lbl: string;
      if (val >= 1000) lbl = `$${(val / 1000).toFixed(1)}k`;
      else if (val >= 1) lbl = `$${val.toFixed(2)}`;
      else lbl = `$${val.toFixed(4)}`;
      ctx.fillText(lbl, pad.left - 8, y + 4);
    }

    const pts = data.map((v, i) => ({
      x: pad.left + (cW / (data.length - 1)) * i,
      y: pad.top + cH - ((v - minV) / range) * cH,
    }));

    const grad = ctx.createLinearGradient(0, pad.top, 0, pad.top + cH);
    grad.addColorStop(0, 'rgba(124, 58, 237, 0.25)');
    grad.addColorStop(1, 'rgba(124, 58, 237, 0)');

    ctx.beginPath();
    pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
    ctx.lineTo(pts[pts.length - 1].x, pad.top + cH);
    ctx.lineTo(pts[0].x, pad.top + cH);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.beginPath();
    pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
    ctx.strokeStyle = '#7c3aed';
    ctx.lineWidth = 2.5;
    ctx.lineJoin = 'round';
    ctx.stroke();

    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.font = '11px "DM Sans", sans-serif';
    ctx.textAlign = 'center';
    labels.forEach((l, i) => {
      if (i % 6 === 0 || i === labels.length - 1) {
        ctx.fillText(l, pts[i].x, H - pad.bottom + 20);
      }
    });

    const last = pts[pts.length - 1];
    ctx.beginPath();
    ctx.arc(last.x, last.y, 5, 0, Math.PI * 2);
    ctx.fillStyle = '#7c3aed';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(last.x, last.y, 10, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(124, 58, 237, 0.3)';
    ctx.lineWidth = 2;
    ctx.stroke();
  }
}
