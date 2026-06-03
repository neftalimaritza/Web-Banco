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

  constructor(
    private personasService: PersonasService,
    private router: Router
  ){}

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


    this.personasService.agregarPersona({ ...this.persona });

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
  seleccionarPersona(indice: number){
    this.router.navigate([ '/alta-tarjetas', indice ]);
  }
}
