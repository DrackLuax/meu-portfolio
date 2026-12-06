import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONTATOS, OBJETIVO } from '../../data/perfil';

@Component({
  imports: [RouterLink],
  selector: 'app-objetivo-profissional',
  styleUrl: './objetivo-profissional.css',
  templateUrl: './objetivo-profissional.html',
})
export class ObjetivoProfissional {
  readonly objetivo = OBJETIVO;
  readonly linkedin = CONTATOS[0].link;
  readonly whatsapp = CONTATOS[1].link;
}
