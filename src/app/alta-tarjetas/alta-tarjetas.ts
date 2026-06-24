import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { PersonasService }
  from '../personas.service';

@Component({
  selector: 'app-alta-tarjetas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './alta-tarjetas.html',
  styleUrl: './alta-tarjetas.css',
})


export class AltaTarjetasComponent {
  persona: any;
  personaId: number = 0;
  tarjeta = {
    tipoTarjeta: '',
    numeroTarjeta: '',
    nipTarjeta: '',
    cvvTarjeta: '',
    fechaVencimiento: ''
  };

  personas: any[] = [];
  tarjetas: any[] = [];

  tarjetaSeleccionada: number | null = null;


  constructor(
    private route: ActivatedRoute,
    private personasService: PersonasService
  ) { 
    console.log("Se ejecuta constructor");
  }

  ngOnInit() {
    this.personaId = Number(this.route.snapshot.paramMap.get('id'));
    this.persona = this.personasService.obtenerPersona(this.personaId);
    this.getTarjetas();
  }
  ngAfterViewChecked(){

  }


  obtenerPersona() {
    return this.personasService.obtenerPersona(
      this.personaId
    );
  }

  agregarTarjeta() {
    if (
      !this.tarjeta.tipoTarjeta ||
      !this.tarjeta.numeroTarjeta ||
      !this.tarjeta.nipTarjeta ||
      !this.tarjeta.cvvTarjeta ||
      !this.tarjeta.fechaVencimiento
    ) {
      alert('Llena todos los campos');
      return;
    }

    if (this.tarjetaSeleccionada === null) {
      this.personasService.agregarTarjeta(
        this.personaId, { ...this.tarjeta }
      );
    } else {
      this.personasService.editarTarjeta(
        this.personaId, this.tarjetaSeleccionada, { ...this.tarjeta }
      );
      this.tarjetaSeleccionada = null;
    }

    this.tarjeta = {

      tipoTarjeta: '',
      numeroTarjeta: '',
      nipTarjeta: '',
      cvvTarjeta: '',
      fechaVencimiento: ''
    };
  }

  eliminarTarjeta(indiceTarjeta: number) {
    this.personasService.eliminarTarjeta(
      this.personaId,
      indiceTarjeta
    );
  }

  editarTarjeta(indice: number) {
    const persona = this.obtenerPersona();
    const tarjeta = persona.tarjetas[indice];
    this.tarjeta = {
      tipoTarjeta: tarjeta.tipoTarjeta,
      numeroTarjeta: tarjeta.numeroTarjeta,
      nipTarjeta: tarjeta.nipTarjeta,
      cvvTarjeta: tarjeta.cvvTarjeta,
      fechaVencimiento: tarjeta.fechaVencimiento,
    };
    this.tarjetaSeleccionada = indice;
  }

   getTarjetas() {
    console.log("Se ejecuta getTarjetas");
    console.log("ID enviado:", this.personaId);
    this.personasService.obtenerTarjetasPorPersonaApi(this.personaId).subscribe({
      next: (respuesta) => {
        console.log('Datos:', respuesta);
        this.tarjetas = respuesta.data;
        console.log(this.tarjetas);
      },
      error: (error) => {
        console.error('Error:', error);
      }
    });
  }
  
  soloNumeros(event: KeyboardEvent) {
    const charCode = event.charCode;
    if (charCode < 48 || charCode > 57) {
      event.preventDefault();
    }
  }
}
