import { Component } from '@angular/core';
import { Router } from '@angular/router';

import { LoginService } from '../login/login.service';
import { Usuario } from '../models/usuario.model';

interface ItemMenu {
  rotulo: string;
  rota: string;
  icone: string;
}

/**
 * Página Home — Ação 2.
 *  - Passo 4: cartão com informação de boas-vindas ao sistema;
 *  - Passo 5: item de logout;
 *  - Passo 6: imagem de fundo;
 *  - Passo 7: link para acesso à página dashboard.
 */
@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {

  usuario: Usuario | null = this.loginService.usuarioLogado();

  sidebarAberta = false;

  // *ngFor: itens de navegação do menu lateral.
  itensMenu: ItemMenu[] = [
    { rotulo: 'Home', rota: '/home', icone: 'bi-house-door' },
    { rotulo: 'Dashboard', rota: '/dashboard', icone: 'bi-speedometer2' }
  ];

  constructor(private loginService: LoginService, private router: Router) { }

  alternarSidebar(): void {
    this.sidebarAberta = !this.sidebarAberta;
  }

  // Passo 5: item de logout.
  sair(): void {
    this.loginService.logout();
    this.router.navigate(['/login']);
  }
}
