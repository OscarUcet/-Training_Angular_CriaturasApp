import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CriaturasService } from '../../services/criaturas';
import { Criatura } from '../../models/criatura';

@Component({
  selector: 'app-detalle',
  standalone: true,
  templateUrl: './detalle.html',
  styleUrls: ['./detalle.css'],
  imports: []
})
export class Detalle {
  criatura?: Criatura;

  constructor(private ruta: ActivatedRoute, private servicio: CriaturasService) {
    const id = +this.ruta.snapshot.paramMap.get('id')!;
    this.criatura = this.servicio.getPorId(id);
  }
}
