import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})

export class PersonasService {

  personas: any[] = [];
  
  private apiUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) { }

  agregarPersona(persona: any) {
    this.personas.push(persona);
  }

  obtenerPersonas() {
    return this.personas;
  }

  obtenerPersona(indice: number) {
    return this.personas[indice];
  }

  eliminarPersona(indice: number) {
    this.personas.splice(indice, 1);
  }

  editarPersona(indice: number, persona: any) {
    this.personas[indice] = persona;
  }

  agregarTarjeta(indicePersona: number, tarjeta: any) {
    this.personas[indicePersona].tarjetas.push(tarjeta);
  }

  eliminarTarjeta(indicePersona: number, indiceTarjeta: number) {
    this.personas[indicePersona].tarjetas.splice(indiceTarjeta, 1);
  }

  editarTarjeta(indicePersona: number, indiceTarjeta: number, tarjeta: any) {
    this.personas[indicePersona].tarjetas[indiceTarjeta] = tarjeta;
  }

  /********************************************* */
  obtenerPersonasApi(): Observable<any> {
    return this.http.get(this.apiUrl + "/getPersonas");
  }

  obtenerTarjetasPorPersonaApi(idPersona: number): Observable<any> {
    return this.http.post(this.apiUrl + "/getTarjetasByPersona", { idPersona: idPersona });
  }

}