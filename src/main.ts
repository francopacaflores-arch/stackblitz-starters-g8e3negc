import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { Primero } from './app/primero/primero';

@Component({
  selector: 'app-root',
  imports: [Primero],
  template: `
{{mensaje}}
<app-primero></app-primero>
<app-primero></app-primero>
  `,
})
export class App {
  mensaje = 'hola mundo';
}

bootstrapApplication(App);
