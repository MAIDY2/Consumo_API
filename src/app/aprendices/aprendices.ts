import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../services/api';

@Component({
  selector: 'app-aprendices',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './aprendices.html',
  styleUrls: ['./aprendices.css']
})
export class Aprendices implements OnInit {

  aprendices: any[] = [];

  nuevoAprendiz = {
    nombre: '',
    apellido: '',
    ficha: '',
    correo: ''
  };

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.cargarAprendices();
  }

  cargarAprendices() {
    this.api.getAprendices().subscribe((data: any) => {
      this.aprendices = data;
    });
  }

  guardarAprendiz() {

    if (
      !this.nuevoAprendiz.nombre ||
      !this.nuevoAprendiz.apellido ||
      !this.nuevoAprendiz.ficha ||
      !this.nuevoAprendiz.correo
    ) {
      alert('Todos los campos son obligatorios');
      return;
    }

    this.api.addAprendiz(this.nuevoAprendiz)
      .subscribe(() => {

        alert('Aprendiz registrado');

        this.cargarAprendices();

        this.nuevoAprendiz = {
          nombre: '',
          apellido: '',
          ficha: '',
          correo: ''
        };

      });
  }
}