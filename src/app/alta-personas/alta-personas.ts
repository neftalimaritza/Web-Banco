import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { PersonasService }
  from '../personas.service';



@Component({
  selector: 'app-alta-personas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './alta-personas.html',
  styleUrl: './alta-personas.css',
})

export class AltaPersonasComponent {
  persona = {
    nombre: '',
    apellidoPaterno: '',
    apellidoMaterno: '',
    edad: null as number | null,
    correoElectronico: '',
    tarjetas: []
  };
/*
  personas: Array<{}> = [{    nombres: String,
    apellidoPaterno: String,
    apellidoMaterno: String,
    edad: Number,
    correoElectronico: String}];*/

    personas: any[] = [];
  personaSeleccionada: number | null = null;

  constructor(
    private personasService: PersonasService,
    private router: Router
  ) {
    console.log("Se ejecuta constructor.");
         this.getPersonas();
  }
    ngAfterViewChecked(){
 
    }

  agregarPersona() {
    if (
      !this.persona.nombre ||
      !this.persona.apellidoPaterno ||
      !this.persona.apellidoMaterno ||
      this.persona.edad === null ||
      !this.persona.correoElectronico
    ) {
      alert('Llena todos los campos');
      return;
    }

    if (this.personaSeleccionada === null) {
      this.personasService.agregarPersona({ ...this.persona });
    } else {
      this.personasService.editarPersona(
        this.personaSeleccionada,
        { ...this.persona }
      );
      this.personaSeleccionada = null;
    }

    this.persona = {
      nombre: '',
      apellidoPaterno: '',
      apellidoMaterno: '',
      edad: null,
      correoElectronico: '',
      tarjetas: []
    };
  }

  obtenerPersonas() {
    return this.personasService.obtenerPersonas();
  }

  irATarjetas(idPersona: number) {
    this.router.navigate(['/alta-tarjetas', idPersona]);
  }

  eliminarPersona(indice: number) {
    this.personasService.eliminarPersona(indice);
  }

  editarPersona(indice: number) {
    const persona = this.personasService.obtenerPersona(indice);
    this.persona = {
      nombre: persona.nombre,
      apellidoPaterno: persona.apellidoPaterno,
      apellidoMaterno: persona.apellidoMaterno,
      edad: persona.edad,
      correoElectronico: persona.correoElectronico,
      tarjetas: persona.tarjetas
    };
    this.personaSeleccionada = indice;
  }

  getPersonas() {
    console.log("Se ejecuta getPersonas.");
    this.personas = [];
    this.personasService.obtenerPersonasApi().subscribe({
      next: (respuesta) => {
        console.log('Datos:', respuesta);
        this.personas = respuesta.data;//JSON.parse( JSON.stringify(respuesta));
        console.log(this.personas);
      },
      error: (error) => {
        console.error('Error:', error);
      }
    });
  }
  
}
