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
  personaId: number = 0;
  tarjeta = {
    tipoTarjeta: '',
    numeroTarjeta: '',
    nipTarjeta: '',
    cvvTarjeta: '',
    fechaVencimientoTarjeta: ''
  };

  constructor(
    private route: ActivatedRoute,
    private personasService: PersonasService
  ) { }

  ngOnInit() {
    this.personaId = Number(this.route.snapshot.paramMap.get('id'));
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
      !this.tarjeta.fechaVencimientoTarjeta
    ) {

      alert('Llena todos los campos');
      return;

    }

    this.personasService.agregarTarjeta(
      this.personaId, { ...this.tarjeta }
    );

    this.tarjeta = {

      tipoTarjeta: '',
      numeroTarjeta: '',
      nipTarjeta: '',
      cvvTarjeta: '',
      fechaVencimientoTarjeta: ''
    };
  }

  eliminarTarjeta(indiceTarjeta: number) {
    this.personasService.eliminarTarjeta(
      this.personaId,
      indiceTarjeta
    );
  }

  soloNumeros(event: KeyboardEvent) {
    const charCode = event.charCode;
    if (charCode < 48 || charCode > 57) {
      event.preventDefault();
    }
  }
}
