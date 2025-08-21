import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { DocentesService } from '../services/docentes.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, HttpClientModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  dni: string = '';
  contrasena: string = '';

  constructor(private router: Router, private docentesService: DocentesService) {}

  login() {
    this.docentesService.login(this.dni, this.contrasena).subscribe({
      next: (res) => {
        localStorage.setItem('token', res.access_token);
        localStorage.setItem('nombre', res.nombre);
        Swal.fire({
          icon: 'success',
          title: 'Inicio de sesión exitoso',
          showConfirmButton: false,
          timer: 1500
        }).then(() => {
          this.router.navigate(['/inicio']);
        });
      },
      error: (err) => {
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'DNI o contraseña incorrectos'
        });
      }
    });
  }

  crearDocente() {
    this.router.navigate(['registrar-docente']);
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
