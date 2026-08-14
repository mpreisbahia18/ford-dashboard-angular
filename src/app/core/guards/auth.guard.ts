import { Injectable } from '@angular/core';
import { CanActivate, Router, UrlTree } from '@angular/router';

import { LoginService } from '../../login/login.service';

/**
 * Guarda de rota simples: impede o acesso a páginas internas (ex.: /home)
 * sem que o usuário tenha efetuado login (Ação 1 - Passo 3).
 */
@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(private loginService: LoginService, private router: Router) { }

  canActivate(): boolean | UrlTree {
    if (this.loginService.estaAutenticado()) {
      return true;
    }
    return this.router.parseUrl('/login');
  }
}
