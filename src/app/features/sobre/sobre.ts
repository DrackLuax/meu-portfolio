import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONTATOS, PERFIL } from '../../data/perfil';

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
    {
      titulo: 'Estagiário Auxiliar de Informática',
      periodo: '2026',
      texto: 'Cabo Norte Topografia e Georreferenciamento: rede do escritório, montagem de computadores, suporte ao usuário e site da empresa.',
    },
    {
      titulo: 'Programador Full Stack',
      periodo: '2026',
      texto: 'Qualificação do SENAI (Programa Autonomia e Renda Petrobras) com lógica de programação, front-end e back-end.',
    },
    {
      titulo: 'Técnico em Redes',
      periodo: '2025',
      texto: 'Formação técnica no IFAP com foco em infraestrutura de redes, configuração de dispositivos, protocolos e segurança da informação.',
    },
  ];

  readonly links = [
    { rota: '/objetivo-profissional', imagem: 'assets/img/projeto1.png', texto: 'Ver objetivo' },
    { rota: '/experiencia', imagem: 'assets/img/projeto2.png', texto: 'Ver experiência e projetos' },
    { rota: '/formacao-academica', imagem: 'assets/img/projeto3.png', texto: 'Ver formação' },
  ];
}
