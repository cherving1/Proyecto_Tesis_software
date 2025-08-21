import { Injectable } from '@angular/core';
import {API_URL} from '../conexion';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AlumnosService {

  constructor(private http: HttpClient) { }

  getAlumnos(): Observable<any> {
    return this.http.get(API_URL + '/alumnos/nombres/');
  }

  getAlumno(id: number): Observable<any> {
    return this.http.get(API_URL + '/alumnos/' + id);
  }

  getDetallesAlumno(id: number): Observable<any> {
    return this.http.get(API_URL + '/ai-assistant/student/'+ id);
  }

}