import { Injectable } from '@angular/core';
import {
  HttpEvent, HttpHandler, HttpInterceptor, HttpRequest, HttpResponse
} from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

import { environment } from '../../../environments/environment';
import { MOCK_USUARIOS, MOCK_VEICULOS, MOCK_VEICULOS_DADOS } from '../mock/mock-data';

/**
 * Interceptor usado apenas quando `environment.useMock = true`.
 *
 * Como os arquivos de rota da API não vieram completos no desafio, este
 * interceptor "finge" ser o back-end: intercepta as chamadas feitas pelo
 * LoginService e pelo VehicleService e devolve os dados fictícios de
 * `mock-data.ts` (copiados do data2.db original), com um pequeno atraso
 * artificial só para simular uma chamada de rede de verdade.
 *
 * Quando você conseguir os arquivos que faltam na API, basta trocar
 * `useMock` para `false` em `src/environments/environment.ts` — nenhum
 * outro arquivo do projeto precisa mudar.
 */
@Injectable()
export class MockInterceptor implements HttpInterceptor {

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    if (!environment.useMock) {
      return next.handle(req);
    }

    const usuariosUrl = `${environment.apiUrl}/user`;
    const veiculosUrl = `${environment.apiUrl}/vehicle`;
    const dadosUrl = `${environment.apiUrl}/vehicleData`;

    if (req.method === 'GET' && req.url === usuariosUrl) {
      return this.responderComo(MOCK_USUARIOS);
    }

    if (req.method === 'GET' && req.url === veiculosUrl) {
      return this.responderComo(MOCK_VEICULOS);
    }

    if (req.method === 'GET' && req.url === dadosUrl) {
      return this.responderComo(MOCK_VEICULOS_DADOS);
    }

    // Qualquer outra chamada segue normalmente (não é mockada).
    return next.handle(req);
  }

  private responderComo(corpo: unknown): Observable<HttpEvent<any>> {
    return of(new HttpResponse({ status: 200, body: corpo })).pipe(delay(400));
  }
}
