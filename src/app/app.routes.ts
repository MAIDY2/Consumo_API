import { Routes } from '@angular/router';
import { InstructoresComponent } from './instructores/instructores';
import { Cursos } from './cursos/cursos';
import { Aprendices } from './aprendices/aprendices';
import { Matriculas } from './matriculas/matriculas';

export const routes: Routes = [

  {
    path: '',
    component: InstructoresComponent
  },

  {
    path: 'cursos',
    component: Cursos
  },
  {
    path:'aprendices',
    component:Aprendices
  },
  {
    path:'matriculas',
    component:Matriculas
  }

];