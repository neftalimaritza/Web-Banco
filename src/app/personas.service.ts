import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})

export class PersonasService {

  personas: any[] = [];

  agregarPersona(persona: any) {

    this.personas.push(persona);

  }

  obtenerPersonas() {

    return this.personas;

  }

  obtenerPersona(indice: number) {

    return this.personas[indice];

  }

  agregarTarjeta(
    indicePersona: number,
    tarjeta: any
  ) {

    this.personas[indicePersona]
      .tarjetas
      .push(tarjeta);

  }

  eliminarTarjeta(
    indicePersona: number,
    indiceTarjeta: number
) {

  this.personas[indicePersona]
    .tarjetas
    .splice(indiceTarjeta, 1);

}

}