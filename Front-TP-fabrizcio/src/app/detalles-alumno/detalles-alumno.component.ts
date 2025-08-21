import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { RouterLink } from '@angular/router';
import { Router,ActivatedRoute } from '@angular/router';
import { AlumnosService } from '../services/alumnos.service';
@Component({
  selector: 'app-detalles-alumno',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './detalles-alumno.component.html',
  styleUrl: './detalles-alumno.component.css',
  standalone: true
})
export class DetallesAlumnoComponent {
  alumno: any;
  cursos: string[] = [];
  idAlumno: number = 0;

  constructor(private router: Router, private alumnosService: AlumnosService , private route: ActivatedRoute) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.idAlumno = id;
    this.alumnosService.getDetallesAlumno(id).subscribe((resp) => {
      this.alumno = resp.alumno;
      this.cursos = Object.keys(this.alumno.calificaciones_por_curso);
    });
  }

  

  regresar() {
    this.router.navigate(['/alumno',this.idAlumno]);
  }
}
