import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../services/api';

@Component({
  selector: 'app-instructores',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './instructores.html',
  styleUrl: './instructores.css'
})

export class InstructoresComponent implements OnInit {

  instructores: any[] = [];

  nuevoInstructor = {
    nombre: '',
    apellido: '',
    correo: '',
    especialidad: ''
  };

  constructor(
    private api: ApiService
  ){}

  ngOnInit(): void {
    this.cargarInstructores();

  }



  cargarInstructores(){

    this.api.getInstructores()
    .subscribe({

      next:(data:any)=>{
        this.instructores = data;
      },
      error:(error)=>{
        console.log("Error cargando instructores:", error);
      }

    });

  }
  guardarInstructor(){
    this.api.addInstructor(this.nuevoInstructor)
    .subscribe({

      next:(res:any)=>{
        console.log("Instructor guardado:", res);

        this.instructores = [
          ...this.instructores,
          res[0]
        ];

        this.nuevoInstructor = {
          nombre:'',
          apellido:'',
          correo:'',
          especialidad:''
        };


      },


      error:(error)=>{

        console.log("Error guardando instructor:", error);

      }


    });


  }


}