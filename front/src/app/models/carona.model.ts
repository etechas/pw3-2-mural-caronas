// Mesmos campos da classe Carona (@Entity) do Spring Boot
export type StatusCarona = 'DISPONIVEL' | 'LOTADO';

export interface Carona {
  id?: number;
  nomeMotoristaOuLider: string;
  bairroOrigem: string;
  horarioSaida: string; // "HH:mm" ou "HH:mm:ss" (LocalTime no Java)
  vagasDisponiveis: number;
  status?: StatusCarona;
}
