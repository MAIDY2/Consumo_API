import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../services/api';


@Component({
  selector: 'app-matriculas',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './matriculas.html',
  styleUrls: ['./matriculas.css']
})

export class Matriculas implements OnInit {

  matriculas: any[] = [];

  cursos: any[] = [];

  aprendices: any[] = [];

nuevaMatricula = {

    aprendiz_id: '',

    curso_id: '',

    fecha_matricula: '',

    estado: ''

  };

  constructor(
    private api: ApiService
  ) {}

  ngOnInit(): void {

    this.cargarMatriculas();

    this.cargarCursos();

    this.cargarAprendices();

  }

  cargarMatriculas(){

    this.api.getMatriculas()
    .subscribe({

      next:(data:any)=>{

        this.matriculas = data;

      },


      error:(error)=>{

        console.log("Error cargando matrículas:", error);

      }

    });
  }
  cargarCursos(){

    this.api.getCursos()
    .subscribe({

      next:(data:any)=>{

        this.cursos = data;

      },

      error:(error)=>{

        console.log(error);

      }

    });


  }
  cargarAprendices(){


    this.api.getAprendices()
    .subscribe({

      next:(data:any)=>{

        this.aprendices = data;

      },


      error:(error)=>{

        console.log(error);

      }

    });

  }
  guardarMatricula(){
    if(

      !this.nuevaMatricula.aprendiz_id ||

      !this.nuevaMatricula.curso_id ||

      !this.nuevaMatricula.fecha_matricula ||

      !this.nuevaMatricula.estado

    ){

      alert("Todos los campos son obligatorios");

      return;

    }
     this.api.addMatricula(this.nuevaMatricula)
    .subscribe({

      next:(res)=>{
        console.log("Matrícula guardada:", res);


        alert("Matrícula registrada");


        this.cargarMatriculas();

        this.nuevaMatricula = {

          aprendiz_id:'',

          curso_id:'',

          fecha_matricula:'',

          estado:''

        };


      },

      error:(error)=>{

        console.log("Error guardando matrícula:", error);

      }

    });

  }

}