import { Component, HostListener, ViewChild, ElementRef } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AlumnosService } from '../services/alumnos.service';
import { IAService } from '../services/ia.service';
import { marked } from 'marked';

@Component({
  selector: 'app-alumno',
  standalone: true,
  imports: [FormsModule, RouterModule, CommonModule],
  templateUrl: './alumno.component.html',
  styleUrl: './alumno.component.css'
})
export class AlumnoComponent {
  alumnoSeleccionado: any = null;
  alumnos: { id: number, nombre: string }[] = [];
  filtro: string = '';
  verificarFoccus: boolean = false;
  idAlumno: number = 0;

  mensajes: { texto: string, emisor: 'usuario' | 'ia' }[] = [];
  nuevoMensaje: string = '';
  escribiendo: boolean = false;

  @ViewChild('chatScroll') chatScroll!: ElementRef<HTMLDivElement>;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private alumnosService: AlumnosService,
    private iaService: IAService
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      const id = Number(params['id']);
      this.idAlumno = id;
      this.alumnosService.getAlumno(id).subscribe({
        next: (data) => {
          this.alumnoSeleccionado = data;
        },
        error: (err) => {
          console.error('Error al obtener alumno:', err);
        }
      });
    });

    this.alumnosService.getAlumnos().subscribe({
      next: (data: any[]) => {
        this.alumnos = data.map((a: any) => ({
          id: a.Alumno_ID,
          nombre: a.Nombre
        }));
      },
      error: (err) => {
        console.error('Error al obtener lista de alumnos:', err);
      }
    });
  }
  get inteligenciaPrincipal(): { Tipo_Inteligencia: string; Puntaje: number } | null {
    const inteligencias = this.alumnoSeleccionado?.inteligencias;
    if (!inteligencias || inteligencias.length === 0) return null;

    return inteligencias.reduce(
      (max: { Tipo_Inteligencia: string; Puntaje: number }, actual: { Tipo_Inteligencia: string; Puntaje: number }) =>
        actual.Puntaje > max.Puntaje ? actual : max
    );
  }
  get alumnosFiltrados() {
    return this.alumnos.filter(a =>
      a.nombre.toLowerCase().includes(this.filtro.toLowerCase())
    );
  }
  
  goToAlumno(id: number) {
    this.router.navigate(['/alumno', id]);
    this.verificarFoccus = false;
  }

  enviarMensaje() {
    const mensaje = this.nuevoMensaje.trim();
    if (!mensaje || !this.alumnoSeleccionado?.Alumno_ID) return;

    this.mensajes.push({ texto: mensaje, emisor: 'usuario' });
    this.nuevoMensaje = '';
    this.scrollChat();

    this.escribiendo = true;

    this.iaService.mensajeIA(this.alumnoSeleccionado.Alumno_ID, mensaje).subscribe({
      next: (respuesta) => {
        this.escribiendo = false;
        this.mensajes.push({
          texto: marked.parse(respuesta.response || 'Respuesta recibida.') as string,
          emisor: 'ia'
        });
        this.scrollChat();
      },
      error: () => {
        this.escribiendo = false;
        this.mensajes.push({
          texto: 'Error al obtener respuesta de la IA.',
          emisor: 'ia'
        });
        this.scrollChat();
      }
    });
  }

  scrollChat() {
    setTimeout(() => {
      this.chatScroll.nativeElement.scrollTop = this.chatScroll.nativeElement.scrollHeight;
    }, 100);
  }

  @HostListener('document:click', ['$event']) 
  onClick(event: MouseEvent): void {
    const clickedInside = (event.target as HTMLElement).closest('.buscador');
    if (!clickedInside) {
      this.verificarFoccus = false;
    }
  }

  salir() {
    this.router.navigate(['/login']);
  }
  detalles() {
    this.router.navigate(['detalles-alumno',this.idAlumno]);
  }
  regresar() {
    this.router.navigate(['/inicio']);
  }
}
