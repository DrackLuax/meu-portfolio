import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONTATOS, PAGINAS, PERFIL } from '../../data/perfil';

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
  readonly paginas = PAGINAS;

  readonly destaques = [
    {
      titulo: 'Estágio em Informática',
      periodo: '2026',
      texto: 'Cabo Norte Topografia: rede do escritório, montagem de computadores, suporte ao usuário e site da empresa.',
    },
    {
      titulo: 'Programador Full Stack',
      periodo: '2026',
      texto: 'Qualificação do SENAI com lógica de programação, front-end e back-end, pelo Programa Autonomia e Renda Petrobras.',
    },
    {
      titulo: 'Técnico em Redes',
      periodo: '2025',
      texto: 'Formação técnica no IFAP com foco em infraestrutura de redes, configuração de dispositivos, protocolos e segurança da informação.',
    },
  ];
}
