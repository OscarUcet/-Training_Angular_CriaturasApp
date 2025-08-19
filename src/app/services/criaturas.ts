import { Injectable } from '@angular/core';
import { Criatura } from '../models/criatura';

@Injectable({
  providedIn: 'root'
})

export class CriaturasService {
  private criaturas: Criatura[] = [];

  constructor() {
    const data = localStorage.getItem('criaturas');
    this.criaturas = data ? JSON.parse(data) : [];
  }

  getTodas(): Criatura[] {
    return this.criaturas;
  }

  getPorId(id: number): Criatura | undefined {
    return this.criaturas.find(c => c.id === id);
  }

  agregar(criatura: Criatura) {
    criatura.id = Date.now();
    this.criaturas.push(criatura);
    this.guardar();
  }

  editar(criatura: Criatura) {
    const index = this.criaturas.findIndex(c => c.id === criatura.id);
    if (index > -1) {
      this.criaturas[index] = criatura;
      this.guardar();
    }
  }

  eliminar(id: number) {
    this.criaturas = this.criaturas.filter(c => c.id !== id);
    this.guardar();
  }

  private guardar() {
    localStorage.setItem('criaturas', JSON.stringify(this.criaturas));
  }
}
