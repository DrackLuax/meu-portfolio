import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IDIOMAS, OBJETIVO, SOBRE } from '../../data/perfil';

@Component({
  imports: [RouterLink],
  selector: 'app-objetivo-profissional',
  styleUrl: './objetivo-profissional.css',
  templateUrl: './objetivo-profissional.html',
})
export class ObjetivoProfissional {
  readonly sobre = SOBRE;
  readonly objetivo = OBJETIVO;
  readonly idiomas = IDIOMAS;
}
