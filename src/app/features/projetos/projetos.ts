import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PRIMEIROS_PASSOS, PROJETOS } from '../../data/perfil';

@Component({
  imports: [RouterLink],
  selector: 'app-projetos',
  styleUrl: './projetos.css',
  templateUrl: './projetos.html',
})
export class Projetos {
  readonly projetos = PROJETOS;
  readonly primeirosPassos = PRIMEIROS_PASSOS;
}
