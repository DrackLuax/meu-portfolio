import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter, map } from 'rxjs';
import { CONTATOS, PAGINAS, PERFIL } from '../../data/perfil';

@Component({
  selector: 'app-rodape',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './rodape.html',
  styleUrl: './rodape.css',
})
export class Rodape {
  private readonly router = inject(Router);

  readonly nome = PERFIL.nome;
  readonly contatos = CONTATOS;

  private readonly url = toSignal(
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      map((e) => e.urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );

  readonly proxima = computed(() => {
    const atual = PAGINAS.findIndex((p) => this.url().startsWith(p.rota));
    return PAGINAS[(atual + 1) % PAGINAS.length];
  });
}
