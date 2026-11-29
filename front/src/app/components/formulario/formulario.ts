import { Component, OnInit, inject } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Carona } from '../../models/carona.model';
import { CaronaService } from '../../services/carona.service';

@Component({
  selector: 'app-formulario',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './formulario.html',
  styleUrl: './formulario.css'
})
export class Formulario implements OnInit {
  private fb = inject(FormBuilder);
  private service = inject(CaronaService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  // Se tiver id na rota (/editar/:id) é edição, senão é cadastro
  id?: number;
  salvando = false;
  mensagemErro = '';

  form = this.fb.group({
    nomeMotoristaOuLider: ['', [Validators.required, Validators.maxLength(100)]],
    bairroOrigem: ['', [Validators.required, Validators.maxLength(100)]],
    horarioSaida: ['', Validators.required],
    vagasDisponiveis: [1, [Validators.required, Validators.min(0), Validators.max(50)]]
  });

  get edicao(): boolean {
    return this.id !== undefined;
  }

  ngOnInit(): void {
    const idRota = this.route.snapshot.paramMap.get('id');
    if (idRota) {
      this.id = Number(idRota);
      this.service.buscarPorId(this.id).subscribe({
        next: (carona) => {
          this.form.patchValue({
            ...carona,
            horarioSaida: carona.horarioSaida.substring(0, 5) // "06:30:00" -> "06:30"
          });
        },
        error: () => (this.mensagemErro = 'Não foi possível carregar a carona.')
      });
    }
  }

  // Mostra o erro do campo só depois que o usuário mexeu nele
  invalido(campo: string): boolean {
    const controle = this.form.get(campo);
    return !!controle && controle.invalid && (controle.touched || controle.dirty);
  }

  salvar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.salvando = true;
    this.mensagemErro = '';
    const carona = this.form.getRawValue() as Carona;

    const requisicao = this.edicao
      ? this.service.atualizar(this.id!, carona)
      : this.service.cadastrar(carona);

    requisicao.subscribe({
      next: () => {
        const mensagem = this.edicao ? 'Carona atualizada com sucesso!' : 'Carona cadastrada com sucesso!';
        this.router.navigate(['/'], { state: { mensagem } });
      },
      error: (erro: HttpErrorResponse) => {
        this.mensagemErro = erro.error?.message || 'Não foi possível salvar a carona.';
        this.salvando = false;
      }
    });
  }
}
