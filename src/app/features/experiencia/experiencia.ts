import { Component } from '@angular/core';
import { EXPERIENCIA, PROJETOS } from '../../data/perfil';

@Component({
  imports: [],
  selector: 'app-experiencia',
  styleUrl: './experiencia.css',
  templateUrl: './experiencia.html',
})
export class Experiencia {
  readonly experiencia = EXPERIENCIA;
  readonly projetos = PROJETOS;
}
