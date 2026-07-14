import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private url = 'https://etzxxpjwbeodxaudgibk.supabase.co/rest/v1';
  private headers = new HttpHeaders({
  'apikey': 'sb_publishable_1rQHyOKdbYKDrmROmJkK-w_RKTs_0dZ',
  'Authorization': 'Bearer sb_publishable_1rQHyOKdbYKDrmROmJkK-w_RKTs_0dZ',
  'Content-Type': 'application/json'
});
  constructor(private http: HttpClient) {}
  // INSTRUCTORES
  getInstructores() {
    return this.http.get(`${this.url}/instructores`, {
      headers: this.headers
    });
  }
 addInstructor(data: any) {
  return this.http.post(
    `${this.url}/instructores`,
    data,
    {
      headers: this.headers.set(
        'Prefer',
        'return=representation'
      )
    }
  );
}
  // CURSOS
  getCursos() {
  return this.http.get(
    `${this.url}/cursos?select=id,nombre,duracion,jornada,instructor:instructores(nombre,apellido)`,
    {
      headers: this.headers
    }
  );
}

  addCurso(data: any) {
    return this.http.post(`${this.url}/cursos`, data, {
      headers: this.headers
    });
  }

  // APRENDICES
  getAprendices() {
    return this.http.get(`${this.url}/aprendices`, {
      headers: this.headers
    });
  }

  addAprendiz(data: any) {
    return this.http.post(`${this.url}/aprendices`, data, {
      headers: this.headers
    });
  }

  // MATRICULAS
  getMatriculas() {

  return this.http.get(
    `${this.url}/matriculas?select=id,fecha_matricula,estado,aprendiz:aprendices(nombre,apellido),curso:cursos(nombre)`,
    {
      headers: this.headers
    }
  );

}

  addMatricula(data: any) {
    return this.http.post(`${this.url}/matriculas`, data, {
      headers: this.headers
    });
  }
}