import { Component } from '@angular/core';
import { CONQUISTAS, CURSOS, FORMACAO, HABILIDADES, IDIOMAS } from '../../data/perfil';

@Component({
  imports: [],
  selector: 'app-formacao-academica',
  styleUrl: './formacao-academica.css',
  templateUrl: './formacao-academica.html',
})
export class FormacaoAcademica {
  readonly formacao = FORMACAO;
  readonly cursos = CURSOS;
  readonly conquistas = CONQUISTAS;
  readonly idiomas = IDIOMAS;
  readonly habilidades = HABILIDADES;
}
