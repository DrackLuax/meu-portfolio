import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EXPERIENCIA } from '../../data/perfil';

@Component({
  imports: [RouterLink],
  selector: 'app-experiencia',
  styleUrl: './experiencia.css',
  templateUrl: './experiencia.html',
})
export class Experiencia {
  readonly experiencia = EXPERIENCIA;
}
