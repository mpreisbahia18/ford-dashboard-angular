import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { of } from 'rxjs';

import { environment } from '../../environments/environment';
import { Usuario } from '../models/usuario.model';

const USUARIO_LOGADO_KEY = 'ford_usuario_logado';

/**
 * Serviço responsável pela Ação 1 - Passo 3:
 *  - Buscar (GET) os usuários cadastrados no back-end;
 *  - Validar as credenciais informadas no formulário de login;
 *  - Controlar o estado de autenticação da aplicação (sessão local).
 *
 * ATENÇÃO / AJUSTE NECESSÁRIO:
 * O endpoint abaixo (`/user`) foi definido a partir do nome da tabela
 * encontrada no banco (data2.db) fornecido junto ao desafio, seguindo o
 * mesmo padrão usado nos endpoints já confirmados no PDF (ex.: /vehicle).
 * Os arquivos de rota da API (app/api, app/routes, config/express.js) NÃO
 * vieram no .zip que você enviou (as pastas estavam vazias), então não foi
 * possível confirmar 100% o caminho exato nem o formato exato do JSON
 * devolvido pelo back-end. Se, ao rodar "npm start" na API, o endpoint ou os
 * nomes dos campos forem diferentes, ajuste apenas as constantes/mapeamento
 * abaixo — o restante do código não precisa mudar.
 */
@Injectable({
  providedIn: 'root'
})
export class LoginService {

  private readonly usuariosUrl = `${environment.apiUrl}/user`;

  constructor(private http: HttpClient) { }

  /**
   * Busca a lista de usuários cadastrados no back-end.
   */
  buscarUsuarios(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(this.usuariosUrl).pipe(
      // Mapeia a resposta crua da API para o modelo Usuario utilizado no front-end.
      // Caso o back-end retorne os campos com outros nomes (ex.: user_name,
      // user_password), basta ajustar o "map" abaixo.
      map((usuarios: any[]) => (usuarios || []).map(u => this.mapearUsuario(u)))
    );
  }

  /**
   * Valida usuário e senha informados contra os dados cadastrados no back-end
   * (ex.: Usuário: admin / Senha: 123456) e, em caso de sucesso, inicia a
   * sessão do usuário autenticado.
   */
  autenticar(nome: string, senha: string): Observable<Usuario | null> {
    return this.buscarUsuarios().pipe(
      map(usuarios => {
        const usuarioEncontrado = usuarios.find(usuario =>
          this.normalizar(usuario.nome) === this.normalizar(nome) &&
          String(usuario.senha) === String(senha)
        );

        if (usuarioEncontrado) {
          this.iniciarSessao(usuarioEncontrado);
          return usuarioEncontrado;
        }

        return null;
      }),
      catchError(() => {
        // Erro de comunicação com o back-end (ex.: API não iniciada).
        return of(null);
      })
    );
  }

  logout(): void {
    sessionStorage.removeItem(USUARIO_LOGADO_KEY);
  }

  estaAutenticado(): boolean {
    return !!sessionStorage.getItem(USUARIO_LOGADO_KEY);
  }

  usuarioLogado(): Usuario | null {
    const dados = sessionStorage.getItem(USUARIO_LOGADO_KEY);
    return dados ? JSON.parse(dados) : null;
  }

  private iniciarSessao(usuario: Usuario): void {
    sessionStorage.setItem(USUARIO_LOGADO_KEY, JSON.stringify(usuario));
  }

  private normalizar(valor: string | undefined | null): string {
    return (valor ?? '').toString().trim().toLowerCase();
  }

  /**
   * Converte o objeto cru retornado pela API para o formato do modelo
   * Usuario (id, nome, senha, email) fornecido no desafio. Ajuste os nomes
   * de campo do lado esquerdo (ex.: raw.user_name) caso a sua API use outra
   * nomenclatura.
   */
  private mapearUsuario(raw: any): Usuario {
    return {
      id: raw.id ?? raw.user_id,
      nome: raw.nome ?? raw.user_name,
      email: raw.email ?? raw.user_email,
      senha: raw.senha ?? raw.user_password
    };
  }
}
