import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Carona, StatusCarona } from '../../models/carona.model';
import { CaronaService } from '../../services/carona.service';

@Component({
  selector: 'app-listagem',
  imports: [FormsModule],
  templateUrl: './listagem.html',
  styleUrl: './listagem.css'
})
export class Listagem implements OnInit {
  private service = inject(CaronaService);

  caronas: Carona[] = [];
  filtroStatus: StatusCarona | '' = '';
  carregando = false;

  ngOnInit(): void {
    this.carregar();
  }

  // GET: carrega a lista do backend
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
      next: () => this.carregar(),
      error: (erro) => console.error(erro)
    });
  }

  // DELETE
  excluir(carona: Carona): void {
    if (!confirm(`Cancelar a carona de ${carona.nomeMotoristaOuLider}?`)) {
      return;
    }
    this.service.excluir(carona.id!).subscribe({
      next: () => this.carregar(),
      error: (erro) => console.error(erro)
    });
  }

  // "06:30:00" -> "06:30"
  formatarHorario(horario: string): string {
    return horario?.substring(0, 5);
  }
}
