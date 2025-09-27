

import { Component, NgZone } from '@angular/core';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { MatTabsModule } from '@angular/material/tabs';
import { MatCardModule } from '@angular/material/card';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, MatTabsModule, MatCardModule, CurrencyPipe, DatePipe],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class Dashboard {
  private timeoutInMs = 180000; 
  private timeoutId: any;

  ingresos = [
    { descripcion: 'Salario', monto: 2000000, fecha: new Date('2025-09-01') },
    { descripcion: 'Transferencia de Juan', monto: 200000, fecha: new Date('2025-09-10') },
    { descripcion: 'Venta de bici', monto: 700000, fecha: new Date('2025-09-12') },
  { descripcion: 'Intereses bancarios', monto: 120000, fecha: new Date('2025-09-15') }
  ];

  gastos = [
    { descripcion: 'Mercado', monto: 300000, fecha: new Date('2025-09-05') },
    { descripcion: 'Transporte', monto: 80000, fecha: new Date('2025-09-08') },
    { descripcion: 'Restaurante', monto: 150000, fecha: new Date('2025-09-11') },
  { descripcion: 'Netflix', monto: 20000, fecha: new Date('2025-09-15') }
  ];

  ahorros = [
    { descripcion: 'Ahorro inicial', monto: 1000000, tipo: 'Ingreso' },
    { descripcion: 'Compra celular', monto: 400000, tipo: 'Gasto' }
  ];

  constructor(private router: Router, private ngZone: NgZone) {
    this.resetTimer = this.resetTimer.bind(this); 
    this.initListener();
    this.startTimer();
  }

  get totalIngresos(): number {
    return this.ingresos.reduce((sum, item) => sum + (Number(item.monto) || 0), 0);
  }

  get totalGastos(): number {
    return this.gastos.reduce((sum, item) => sum + (Number(item.monto) || 0), 0);
  }

  get saldoFinal(): number {
    return this.totalIngresos - this.totalGastos;
  }

  get totalAhorros(): number {
    let total = 0;
    this.ahorros.forEach(mov => {
      total += mov.tipo === 'Ingreso' ? mov.monto : -mov.monto;
    });
    return total;
  }

 
  private initListener(): void {
    const events = ['mousemove', 'keydown', 'mousedown', 'touchstart'];
    events.forEach(event => {
      window.addEventListener(event, this.resetTimer);
    });
  }

  private clear(): void {
    clearTimeout(this.timeoutId);
  }

  private startTimer(): void {
    this.clear();
    this.ngZone.runOutsideAngular(() => {
      this.timeoutId = setTimeout(() => {
        this.ngZone.run(() => {
          this.router.navigate(['/login']); 
        });
      }, this.timeoutInMs);
    });
  }

  private resetTimer(): void {
    this.startTimer(); 
  }
}
