import { Injectable } from '@angular/core';
import { API_URL } from '../conexion';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class IAService {

  constructor(private http: HttpClient) {}

  mensajeIA(alumno_id: number, mensaje: string): Observable<any> {
    const payload = { alumno_id, mensaje };
    return this.http.post(API_URL + '/personal-chat/send-message-public', payload);
  }

}
