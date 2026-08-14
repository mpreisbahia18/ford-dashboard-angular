import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { LoginService } from './login.service';
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  // Passo 1: formulário reativo para aquisição de nome (usuário) e senha.
  formularioLogin: FormGroup = this.formBuilder.group({
    nome: ['', [Validators.required]],
    senha: ['', [Validators.required]]
  });

  exibirSenha = false;
  carregando = false;
  mensagemErro = '';
  modoMock = environment.useMock;

  constructor(
    private formBuilder: FormBuilder,
    private loginService: LoginService,
    private router: Router
  ) { }

  get nome() {
    return this.formularioLogin.get('nome');
  }

  get senha() {
    return this.formularioLogin.get('senha');
  }

  alternarExibicaoSenha(): void {
    this.exibirSenha = !this.exibirSenha;
  }

  // Passo 2 + Passo 3: ação disparada pelo botão "Entrar", que autentica o
  // usuário buscando os dados cadastrados no back-end.
  entrar(): void {
    this.mensagemErro = '';

    if (this.formularioLogin.invalid) {
      this.formularioLogin.markAllAsTouched();
      return;
    }

    const { nome, senha } = this.formularioLogin.value;

    this.carregando = true;

    this.loginService.autenticar(nome, senha).subscribe(usuario => {
      this.carregando = false;

      if (usuario) {
        this.router.navigate(['/home']);
      } else {
        this.mensagemErro = 'Usuário ou senha inválidos. Verifique os dados e tente novamente.';
      }
    });
  }
}
