import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../services/api';

@Component({
  selector: 'app-cursos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cursos.html',
  styleUrls: ['./cursos.css']
})
export class Cursos implements OnInit {

  cursos: any[] = [];
  instructores: any[] = [];

  nuevoCurso = {
    nombre: '',
    duracion: '',
    jornada: '',
    instructor_id: null
  };


  constructor(private api: ApiService) {}


  ngOnInit(): void {
    this.cargarCursos();
    this.cargarInstructores();
  }


  cargarCursos() {
    this.api.getCursos().subscribe({
      next: (data:any)=>{
        this.cursos = data;
      },
      error:(err)=>{
        console.error(err);
      }
    });
  }
  cargarInstructores() {
    this.api.getInstructores().subscribe({
      next:(data:any)=>{
        this.instructores = data;
      },
      error:(err)=>{
        console.error(err);
      }
    });
  }
  guardarCurso() {


    if(
      !this.nuevoCurso.nombre ||
      !this.nuevoCurso.duracion ||
      !this.nuevoCurso.jornada ||
      !this.nuevoCurso.instructor_id
    ){

      alert("Todos los campos son obligatorios");
      return;

    }


    const curso = {

      nombre: this.nuevoCurso.nombre,

      duracion: this.nuevoCurso.duracion,

      jornada: this.nuevoCurso.jornada,

      instructor_id: this.nuevoCurso.instructor_id

    };

    console.log("Enviando:", curso);
    this.api.addCurso(curso).subscribe({

      next:(res)=>{

        console.log("Curso guardado",res);

        alert("Curso registrado correctamente");

        this.cargarCursos();
        this.nuevoCurso = {

          nombre:'',
          duracion:'',
          jornada:'',
          instructor_id:null

        };

      },

      error:(err)=>{

        console.error("Error:",err);

        alert("Error al guardar curso");

      }

    });


  }

}