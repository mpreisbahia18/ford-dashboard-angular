import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import { environment } from '../../environments/environment';
import { Veiculo } from '../models/veiculo.model';
import { VeiculoDados } from '../models/veiculo-dados.model';

/**
 * Serviço da Ação 3.
 *  - Passo 8/9: busca os veículos (modelo, total de vendas, conectados,
 *    atualizações de software) em GET /vehicle — endereço confirmado no PDF.
 *  - Passo 11: busca os dados detalhados por veículo (VIN) em
 *    GET /vehicleData — endereço confirmado no PDF.
 *
 * Assim como no LoginService, cada método faz um `map` de mapeamento de
 * campos, pois as colunas reais do banco (data2.db) usam nomes diferentes
 * dos modelos do front-end (ex.: vehicle_model em vez de vehicle). Se a sua
 * API já devolver os nomes do modelo diretamente, o mapeamento não altera
 * nada (ele só entra em ação quando o campo "bonito" não existe no JSON
 * recebido).
 */
@Injectable({
  providedIn: 'root'
})
export class VehicleService {

  private readonly veiculosUrl = `${environment.apiUrl}/vehicle`;
  private readonly dadosUrl = `${environment.apiUrl}/vehicleData`;

  constructor(private http: HttpClient) { }

  // Passo 8: lista de veículos para o campo de busca / cartões (Passo 9).
  buscarVeiculos(): Observable<Veiculo[]> {
    return this.http.get<any[]>(this.veiculosUrl).pipe(
      map(veiculos => (veiculos || []).map(v => this.mapearVeiculo(v)))
    );
  }

  // Passo 11: dados detalhados por veículo (código/VIN) para a tabela.
  buscarDadosVeiculos(): Observable<VeiculoDados[]> {
    return this.http.get<any[]>(this.dadosUrl).pipe(
      map(dados => (dados || []).map(d => this.mapearDados(d)))
    );
  }

  private mapearVeiculo(raw: any): Veiculo {
    return {
      id: raw.id ?? raw.vehicle_id,
      vehicle: raw.vehicle ?? raw.vehicle_model,
      volumetotal: raw.volumetotal ?? raw.vehicle_volumetotal,
      connected: raw.connected ?? raw.vehicle_connected,
      softwareUpdates: raw.softwareUpdates ?? raw.vehicle_softwareUpdates
    };
  }

  private mapearDados(raw: any): VeiculoDados {
    return {
      vin: raw.vin ?? raw.vehicledata_vin,
      odometro: raw.odometro ?? raw.vehicledata_odometer,
      nivelCombustivel: raw.nivelCombustivel ?? raw.vehicledata_fuelLevel,
      status: raw.status ?? raw.vehicledata_status,
      lat: raw.lat ?? raw.vehicledata_lat,
      long: raw.long ?? raw.vehicledata_long
    };
  }
}
