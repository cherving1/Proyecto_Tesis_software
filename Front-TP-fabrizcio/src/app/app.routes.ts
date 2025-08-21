import { RouterModule, Routes } from '@angular/router';
import { NgModule } from '@angular/core';
import { AlumnoComponent } from './alumno/alumno.component';



export const routes: Routes = [
    {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full'
    },

    {
        path: 'login',
        loadComponent: () => import('./login/login.component').then(m => m.LoginComponent)
    },
    {
        path: 'registrar-docente',
        loadComponent: () => import('./registrar-docente/registrar-docente.component').then(m => m.RegistrarDocenteComponent)
    },
    {
        path: 'inicio',
        loadComponent: () => import('./inicio/inicio.component').then(m => m.InicioComponent)     
    },
    {
        path: 'alumno/:id',
        loadComponent: () => import('./alumno/alumno.component').then(m => m.AlumnoComponent)     
    }
    ,
    {
        path: 'detalles-alumno/:id',
        loadComponent: () => import('./detalles-alumno/detalles-alumno.component').then(m => m.DetallesAlumnoComponent)
    }
];
