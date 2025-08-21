import { Component, OnInit } from '@angular/core';
import { Router, RouterModule, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AlumnosService } from '../services/alumnos.service';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule, RouterLink],
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.css'
})
export class InicioComponent implements OnInit {
  constructor(private router: Router, private alumnosService: AlumnosService) {}

  alumnos: { id: number, nombre: string }[] = [];
  filtro: string = '';
  escribiendo: boolean = false;
  nombreDocente: string = '';

  ngOnInit(): void {
    this.nombreDocente = localStorage.getItem('nombre')||'';
    this.alumnosService.getAlumnos().subscribe({
      next: (data: any[]) => {
        this.alumnos = data.map(item => ({
          id: item.Alumno_ID,
          nombre: item.Nombre
        }));
      },
      error: (err) => {
        console.error('Error al obtener alumnos', err);
      }
    });
  }
  
  get alumnosFiltrados() {
    return this.alumnos.filter(a =>
      a.nombre.toLowerCase().includes(this.filtro.toLowerCase())
    );
  }

  goToAlumno(id: number) {
    this.router.navigate(['/alumno', id]);
  }

  salir() {
    localStorage.removeItem('token');
    localStorage.removeItem('nombre');
    this.router.navigate(['/login']);
  }
}
