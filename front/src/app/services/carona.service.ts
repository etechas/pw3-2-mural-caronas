import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Carona, StatusCarona } from '../models/carona.model';

@Injectable({ providedIn: 'root' })
export class CaronaService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api/caronas';

  // GET /api/caronas  (ou ?status=DISPONIVEL)
  listar(status?: StatusCarona): Observable<Carona[]> {
    let params = new HttpParams();
    if (status) {
      params = params.set('status', status);
    }
    return this.http.get<Carona[]>(this.apiUrl, { params });
  }

  // GET /api/caronas/{id}
  buscarPorId(id: number): Observable<Carona> {
    return this.http.get<Carona>(`${this.apiUrl}/${id}`);
  }

  // POST /api/caronas
  cadastrar(carona: Carona): Observable<Carona> {
    return this.http.post<Carona>(this.apiUrl, carona);
  }

  // PUT /api/caronas/{id}
  atualizar(id: number, carona: Carona): Observable<Carona> {
    return this.http.put<Carona>(`${this.apiUrl}/${id}`, carona);
  }

  // DELETE /api/caronas/{id}
  excluir(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  // POST /api/caronas/{id}/reservar  -> REGRA DE NEGÓCIO
  reservar(id: number): Observable<Carona> {
    return this.http.post<Carona>(`${this.apiUrl}/${id}/reservar`, {});
  }
}
