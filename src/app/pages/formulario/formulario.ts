import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CriaturasService } from '../../services/criaturas';
import { ActivatedRoute, Router } from '@angular/router';
import { Criatura } from '../../models/criatura';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-formulario',
  standalone: true,
  templateUrl: './formulario.html',
  styleUrls: ['./formulario.css'],
  imports: [CommonModule, ReactiveFormsModule]
})
export class Formulario implements OnInit {
  form!: FormGroup;
  editando = false;
  criaturaId!: number;

  constructor(
    private fb: FormBuilder,
    private servicio: CriaturasService,
    private ruta: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit() {
    this.form = this.fb.group({
      nombre: ['', Validators.required],
      imagen: ['', Validators.required],
      tipo: ['', Validators.required],
      rareza: ['común', Validators.required],
      nivelMagia: [0, [Validators.required, Validators.min(0)]]
    });

    const id = this.ruta.snapshot.paramMap.get('id');
    if (id) {
      this.editando = true;
      this.criaturaId = +id;
      const criatura = this.servicio.getPorId(this.criaturaId);
      if (criatura) this.form.patchValue(criatura);
    }
  }

  guardar() {
    const criatura: Criatura = { ...this.form.value, id: this.criaturaId || 0 };
    if (this.editando) {
      this.servicio.editar(criatura);
    } else {
      this.servicio.agregar(criatura);
    }
    this.router.navigate(['/']);
  }
}
