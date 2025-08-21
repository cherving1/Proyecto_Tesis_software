import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_URL } from '../conexion';

@Injectable({
  providedIn: 'root'
})
export class DocentesService {
  constructor(private http: HttpClient) {}

  login(dni: string, password: string): Observable<any> {
    const body = new URLSearchParams();
    body.set('username', dni);
    body.set('password', password);
    const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
    return this.http.post(`${API_URL}/profesores/login`, body.toString(), { headers });
  }

  getCursosDisponibles(): Observable<any> {
    return this.http.get(`${API_URL}/profesores/cursos/disponibles`);
  }

  agregarDocente(data: any): Observable<any> {
    return this.http.post(`${API_URL}/profesores/register`, data);
  }

  asignarCurso(profesor_id: number, curso_id: number): Observable<any> {
    return this.http.post(`${API_URL}/profesores/${profesor_id}/cursos/${curso_id}`, {});
  }
}
