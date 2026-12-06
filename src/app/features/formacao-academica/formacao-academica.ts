import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONQUISTAS, CURSOS, FORMACAO, HABILIDADES } from '../../data/perfil';

@Component({
  imports: [RouterLink],
  selector: 'app-formacao-academica',
  styleUrl: './formacao-academica.css',
  templateUrl: './formacao-academica.html',
})
export class FormacaoAcademica {
  readonly formacao = FORMACAO;
  readonly cursos = CURSOS;
  readonly conquistas = CONQUISTAS;
  readonly habilidades = HABILIDADES;
}
