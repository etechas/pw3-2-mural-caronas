import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Carona, StatusCarona } from '../../models/carona.model';
import { CaronaService } from '../../services/carona.service';

@Component({
  selector: 'app-listagem',
  imports: [RouterLink, FormsModule],
  templateUrl: './listagem.html',
  styleUrl: './listagem.css'
})
export class Listagem implements OnInit {
  private service = inject(CaronaService);

  caronas: Carona[] = [];
  filtroStatus: StatusCarona | '' = '';
  carregando = false;

  mensagemSucesso = '';

  ngOnInit(): void {
    // Mensagem enviada pelo formulário depois de salvar
    const mensagem = history.state?.mensagem;
    if (mensagem) {
      this.mostrarSucesso(mensagem);
      history.replaceState({}, ''); // não repete a mensagem ao recarregar a página
    }
    this.carregar();
  }

  carregar(): void {
    this.carregando = true;
    this.service.listar(this.filtroStatus || undefined).subscribe({
      next: (lista) => {
        this.caronas = lista;
        this.carregando = false;
      },
      error: (erro) => {
        console.error(erro);
        this.carregando = false;
      }
    });
  }

  // Botão da regra de negócio
  reservar(carona: Carona): void {
    this.service.reservar(carona.id!).subscribe({
      next: (atualizada) => {
        const texto = atualizada.status === 'LOTADO'
          ? `Vaga reservada com ${atualizada.nomeMotoristaOuLider}. A carona agora está LOTADA.`
          : `Vaga reservada com ${atualizada.nomeMotoristaOuLider}. Restam ${atualizada.vagasDisponiveis} vaga(s).`;
        this.mostrarSucesso(texto);
        this.carregar();
      },
      error: (erro) => console.error(erro)
    });
  }

  excluir(carona: Carona): void {
    if (!confirm(`Cancelar a carona de ${carona.nomeMotoristaOuLider}?`)) {
      return;
    }
    this.service.excluir(carona.id!).subscribe({
      next: () => {
        this.mostrarSucesso('Carona cancelada com sucesso.');
        this.carregar();
      },
      error: (erro) => console.error(erro)
    });
  }

  // "06:30:00" -> "06:30"
  formatarHorario(horario: string): string {
    return horario?.substring(0, 5);
  }

  private mostrarSucesso(texto: string): void {
    this.mensagemSucesso = texto;
  }
}
