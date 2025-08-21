import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DocentesService } from '../services/docentes.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-registrar-docente',
  templateUrl: './registrar-docente.component.html',
  styleUrls: ['./registrar-docente.component.css'],
  imports: [FormsModule, CommonModule],
  standalone: true
})
export class RegistrarDocenteComponent implements OnInit {
  nombres: string = '';
  dni: string = '';
  contrasena: string = '';
  cursos: any[] = [];
  cursoSeleccionado: number | null = null;

  constructor(private router: Router, private docentesService: DocentesService) {}

  ngOnInit(): void {
    this.docentesService.getCursosDisponibles().subscribe({
      next: (res) => { this.cursos = res; },
      error: (err) => console.error('Error al obtener cursos:', err)
    });
  }

  registrar() {
    if (!this.nombres.trim() || !this.dni.trim() || !this.contrasena.trim() || !this.cursoSeleccionado) {
      Swal.fire({
        icon: 'warning',
        title: 'Campos incompletos',
        text: 'Todos los campos son obligatorios'
      });
      return;
    }

    const nuevoDocente = {
      DNI: this.dni,
      Nombre: this.nombres,
      Contrasena: this.contrasena
    };

    this.docentesService.agregarDocente(nuevoDocente).subscribe({
      next: (docente) => {
        const profesorId = docente.Profesor_ID ?? docente.id ?? docente.id_profesor;

        if (!profesorId) {
          console.error('No se recibió el ID del docente');
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: 'No se pudo registrar correctamente el docente.'
          });
          return;
        }
        else{
          Swal.fire({
                icon: 'success',
                title: 'Registro exitoso',
                text: 'El docente ha sido registrado y el curso asignado correctamente',
                confirmButtonText: 'Ir al login'
              }).then(() => {
                this.router.navigate(['login']);
              });
        }

        
      },
      error: (err) => {
        console.error('Error al registrar docente:', err);
        if (err.status === 400) {
          Swal.fire({
            icon: 'error',
            title: 'Error de registro',
            text: 'El DNI ya está registrado o los datos son inválidos.'
          });
        } else {
          Swal.fire({
            icon: 'error',
            title: 'Error inesperado',
            text: 'Ocurrió un error al registrar el docente.'
          });
        }
      }
    });
  }

  cancelar() {
    this.router.navigate(['login']);
  }

  // Método para validar que solo se ingresen números en el DNI
  validarDNI(event: any) {
    const input = event.target;
    const value = input.value;
    
    // Solo permitir números
    const soloNumeros = value.replace(/[^0-9]/g, '');
    
    // Limitar a 8 dígitos
    if (soloNumeros.length > 8) {
      this.dni = soloNumeros.substring(0, 8);
    } else {
      this.dni = soloNumeros;
    }
  }

  // Método para prevenir entrada de caracteres no numéricos
  soloNumeros(event: KeyboardEvent) {
    const charCode = event.which ? event.which : event.keyCode;
    
    // Permitir solo números (0-9) y teclas de control
    if (charCode > 31 && (charCode < 48 || charCode > 57)) {
      event.preventDefault();
    }
  }
}