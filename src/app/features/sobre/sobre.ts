import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONTATOS, EXPERIENCIA, FORMACAO, PERFIL } from '../../data/perfil';

@Component({
  selector: 'app-sobre',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './sobre.html',
  styleUrl: './sobre.css'
})
export class Sobre {
  readonly perfil = PERFIL;
  readonly contatos = CONTATOS;
  readonly destaques = [
    { titulo: EXPERIENCIA.titulo, local: 'Cabo Norte Topografia e Georreferenciamento', periodo: EXPERIENCIA.periodo },
    { titulo: FORMACAO[0].titulo, local: FORMACAO[0].local, periodo: FORMACAO[0].periodo },
    { titulo: FORMACAO[1].titulo, local: FORMACAO[1].local, periodo: FORMACAO[1].periodo },
  ];
}
