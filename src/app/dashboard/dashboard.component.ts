import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { Subscription } from 'rxjs';
import { debounceTime, distinctUntilChanged, filter, map } from 'rxjs/operators';

import { VehicleService } from './vehicle.service';
import { Veiculo } from '../models/veiculo.model';
import { VeiculoDados } from '../models/veiculo-dados.model';
import { environment } from '../../environments/environment';

/**
 * Página Dashboard — Ação 3.
 *  - Passo 8: cartão com campo de busca por nome do modelo do veículo;
 *  - Passo 9: três cartões (total de vendas, conectados, update software),
 *    atualizados conforme o modelo selecionado;
 *  - Passo 10: imagem do veículo correspondente ao modelo selecionado;
 *  - Passo 11: tabela com busca por código do veículo (VIN) e cinco campos
 *    de apresentação de dados.
 */
@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit, OnDestroy {

  // Passo 8 / Passo 9
  veiculos: Veiculo[] = [];
  veiculoSelecionado: Veiculo | null = null;
  buscaVeiculoControl = new FormControl('');

  // Passo 11
  dadosVeiculos: VeiculoDados[] = [];
  dadosVeiculosFiltrados: VeiculoDados[] = [];
  buscaCodigoControl = new FormControl('');

  carregandoVeiculos = false;
  carregandoDados = false;
  erro = '';
  modoMock = environment.useMock;

  // Mapeia o nome do modelo (vindo do back-end) para a imagem local
  // correspondente, fornecida junto ao desafio (Passo 10).
  private readonly imagensPorModelo: Record<string, string> = {
    ranger: 'ranger.png',
    mustang: 'mustang.png',
    territory: 'territory.png',
    broncosport: 'broncoSport.png'
  };

  private assinaturas = new Subscription();

  constructor(private vehicleService: VehicleService) { }

  ngOnInit(): void {
    this.observarBuscaVeiculo();
    this.observarBuscaCodigo();
    this.carregarVeiculos();
    this.carregarDadosVeiculos();
  }

  ngOnDestroy(): void {
    this.assinaturas.unsubscribe();
  }

  get imagemVeiculoSelecionado(): string {
    if (!this.veiculoSelecionado) {
      return 'assets/img/ford.png';
    }
    const chave = this.veiculoSelecionado.vehicle.toLowerCase().replace(/\s+/g, '');
    const arquivo = this.imagensPorModelo[chave] ?? 'ford.png';
    return `assets/img/${arquivo}`;
  }

  selecionarVeiculo(veiculo: Veiculo): void {
    this.veiculoSelecionado = veiculo;
    this.buscaVeiculoControl.setValue(veiculo.vehicle, { emitEvent: false });
  }

  private carregarVeiculos(): void {
    this.carregandoVeiculos = true;
    const assinatura = this.vehicleService.buscarVeiculos().subscribe({
      next: veiculos => {
        this.veiculos = veiculos;
        this.carregandoVeiculos = false;
        if (veiculos.length) {
          this.selecionarVeiculo(veiculos[0]);
        }
      },
      error: () => {
        this.carregandoVeiculos = false;
        this.erro = 'Não foi possível carregar os veículos (GET /vehicle). Verifique se a API está em execução.';
      }
    });
    this.assinaturas.add(assinatura);
  }

  private carregarDadosVeiculos(): void {
    this.carregandoDados = true;
    const assinatura = this.vehicleService.buscarDadosVeiculos().subscribe({
      next: dados => {
        this.dadosVeiculos = dados;
        this.dadosVeiculosFiltrados = dados;
        this.carregandoDados = false;
      },
      error: () => {
        this.carregandoDados = false;
      }
    });
    this.assinaturas.add(assinatura);
  }

  // Passo 8: busca reativa por nome do modelo, selecionando automaticamente
  // o veículo quando o texto digitado (ou escolhido na datalist) casa com
  // um dos modelos vindos do back-end.
  private observarBuscaVeiculo(): void {
    const assinatura = this.buscaVeiculoControl.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      filter((termo): termo is string => !!termo),
      map(termo => this.veiculos.find(v => v.vehicle.toLowerCase() === termo.toLowerCase().trim()))
    ).subscribe(veiculoEncontrado => {
      if (veiculoEncontrado) {
        this.selecionarVeiculo(veiculoEncontrado);
      }
    });
    this.assinaturas.add(assinatura);
  }

  // Passo 11: busca reativa por código do veículo (VIN) na tabela.
  private observarBuscaCodigo(): void {
    const assinatura = this.buscaCodigoControl.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      map(termo => (termo ?? '').trim().toLowerCase())
    ).subscribe(termo => {
      this.dadosVeiculosFiltrados = termo
        ? this.dadosVeiculos.filter(dado => dado.vin?.toLowerCase().includes(termo))
        : this.dadosVeiculos;
    });
    this.assinaturas.add(assinatura);
  }
}
