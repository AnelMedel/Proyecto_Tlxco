import { Component } from '@angular/core';
import { Routes } from '@angular/router';

import { TablaAlumnosComponent } from './components/tabla-alumnos-component/tabla-alumnos-component';
import { FormComponent } from './components/form-component/form-component';





export const routes: Routes = [
  {
    path: '',
    component: FormComponent,
  },
  {
    path: 'Tabla',
    component: TablaAlumnosComponent,
  },
];
