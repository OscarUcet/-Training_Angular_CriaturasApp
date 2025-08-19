
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CriaturasService } from '../../services/criaturas';
import { Criatura } from '../../models/criatura';
import { Router } from '@angular/router';

@Component({
  selector: 'app-lista',
  standalone: true,
  templateUrl: './lista.html',
  styleUrls: ['./lista.css'],
  imports: [CommonModule]
})
export class Lista {
  criaturas: Criatura[] = [];

  constructor(private servicio: CriaturasService, private router: Router) {
    this.criaturas = this.servicio.getTodas();
  }

  eliminar(id: number) {
    this.servicio.eliminar(id);
    this.criaturas = this.servicio.getTodas();
  }

  editar(id: number) {
    this.router.navigate(['/editar', id]);
  }

  verDetalle(id: number) {
    this.router.navigate(['/detalle', id]);
  }
}
