# Dashboard FORD — Desafio Sprint 07 Angular

Projeto Angular (baseado em NgModules) desenvolvido para o Desafio Sprint 07.
As três ações do PDF foram implementadas:

- **Ação 1** — Passos 1, 2 e 3 (login)
- **Ação 2** — Passos 4, 5, 6 e 7 (home)
- **Ação 3** — Passos 8, 9, 10 e 11 (dashboard)

## O que foi implementado

### Ação 1 — Login (`src/app/login/`)
- **Passo 1** — Formulário reativo (`ReactiveFormsModule`) para usuário e
  senha, com validação obrigatória.
- **Passo 2** — Botão "Entrar" (submit do formulário), com spinner de
  carregamento e mensagem de erro em credenciais inválidas.
- **Passo 3** — `LoginModule` com `LoginService`, que busca (`GET`) os
  usuários no back-end, autentica comparando usuário/senha e mantém a
  sessão (`sessionStorage`), redirecionando para `/home`.

### Ação 2 — Home (`src/app/home/`)
- **Passo 4** — Cartão "Sistema de Dados FORD" com mensagem de
  boas-vindas usando o nome do usuário autenticado.
- **Passo 5** — Item de logout no menu lateral.
- **Passo 6** — Imagem de fundo (`assets/img/mustang.png`) com overlay.
- **Passo 7** — Menu lateral retrátil (`*ngFor`) com link para `/dashboard`.

### Ação 3 — Dashboard (`src/app/dashboard/`)
- **Passo 8** — Cartão com campo de busca por nome do modelo do veículo
  (`input` + `datalist`, populado via `GET /vehicle`). A seleção é reativa,
  usando os operadores RxJS pedidos no PDF: `debounceTime`,
  `distinctUntilChanged`, `filter` e `map` (`pluck` foi substituído por
  `map`, pois está deprecado desde o RxJS 7 — comentado no código).
- **Passo 9** — Três cartões (Total de Vendas, Conectados, Update
  Software), atualizados automaticamente conforme o veículo selecionado no
  cartão do Passo 8.
- **Passo 10** — Imagem do veículo correspondente ao modelo selecionado,
  exibida ao centro da página (mapeamento nome do modelo → arquivo de
  imagem fornecido no desafio).
- **Passo 11** — Tabela com busca reativa por código do veículo (VIN) via
  `GET /vehicleData`, exibindo cinco campos: Odômetro, Nível de
  Combustível, Status, Lat. e Long.

Um `AuthGuard` (`src/app/core/guards/auth.guard.ts`) impede o acesso direto
a `/home` e `/dashboard` sem login.

## ✅ Modo de demonstração (sem back-end real)

Como os arquivos de rota da API não estavam disponíveis, o projeto vem
configurado por padrão com `useMock: true`
(`src/environments/environment.ts`). Nesse modo, um `MockInterceptor`
(`src/app/core/interceptors/mock.interceptor.ts`) intercepta as chamadas
para `/user`, `/vehicle` e `/vehicleData` e responde com dados fictícios
(`src/app/core/mock/mock-data.ts`) — copiados diretamente do `data2.db`
original, então os valores batem com o que a API real devolveria.

**Ou seja: dá para rodar `npm install` + `npm start` e testar o sistema
inteiro (login, home, dashboard) sem precisar da API rodando.** As telas de
login e dashboard mostram um aviso azul "Modo de demonstração" enquanto
isso estiver ativo.

Quando você conseguir os arquivos que faltam na API de verdade, é só abrir
`src/environments/environment.ts` e trocar `useMock: true` para
`useMock: false` — nenhum outro arquivo precisa mudar.

## ⚠️ Pontos de atenção (leia antes de rodar)

1. **Pasta da API incompleta no .zip original.** Dentro de
   `ArquivosDeSuporteDesafioAngular/api_ford/api`, as pastas `app/api`,
   `app/routes`, `app/infra` e `config` vieram **vazias** — faltam os
   arquivos de rota (`config/express.js` etc.) que o `server.js` importa.
   Como está, a API **não sobe** com `npm start`. Baixe o arquivo completo
   pelo link indicado no PDF (seção "Anexos") ou peça ao professor/monitoria
   os arquivos que faltaram na compactação.

2. **Endpoint de login assumido como `/user`.** O PDF só documenta
   `/vehicle` e `/vehicleData` (Ação 3); para o login não há endpoint
   documentado. Abri o `data2.db` (SQLite) fornecido: a tabela de usuários
   se chama `user`, com o registro `admin / admin@ford.com / 123456`,
   batendo com a validação pedida no PDF. Segui o mesmo padrão de
   nomenclatura dos outros endpoints e usei `http://localhost:3000/user`.
   Se o endpoint real for diferente, ajuste a constante `usuariosUrl` em
   `src/app/login/login.service.ts`.

3. **Mapeamento de campos.** Os modelos fornecidos (`usuario.model.ts`,
   `veiculo.model.ts`) usam nomes "limpos" (`nome`, `senha`, `vehicle`,
   `volumetotal`...), enquanto as colunas reais do banco usam prefixos
   (`user_name`, `vehicle_model`...). Os serviços (`login.service.ts` e
   `vehicle.service.ts`) já tratam os dois formatos automaticamente — não
   é necessário fazer nada, mas vale conferir quando a API estiver rodando
   de verdade. Também criei `veiculo-dados.model.ts` (não fornecido no
   desafio) para a tabela do Passo 11.

## Como rodar

```bash
# 1) instalar dependências do front-end
npm install

# 2) subir a API (em outro terminal, dentro da pasta da API já corrigida)
npm install
npm start
# API disponível em http://localhost:3000

# 3) subir o front-end Angular
npm start
# Aplicação disponível em http://localhost:4200
```

## Credenciais para teste

- **Usuário:** `admin`
- **Senha:** `123456`

## Estrutura do projeto

```
src/app/
├── login/
│   ├── login.component.ts/html/css   -> Passos 1 e 2
│   ├── login.service.ts              -> Passo 3
│   ├── login.module.ts / login-routing.module.ts
├── home/
│   ├── home.component.ts/html/css    -> Passos 4, 5, 6 e 7
│   └── home.module.ts / home-routing.module.ts
├── dashboard/
│   ├── dashboard.component.ts/html/css -> Passos 8, 9, 10 e 11
│   ├── vehicle.service.ts
│   └── dashboard.module.ts / dashboard-routing.module.ts
├── core/guards/auth.guard.ts         -> protege /home e /dashboard sem login
├── models/                           -> usuario.model.ts e veiculo.model.ts
│                                          (fornecidos no desafio) +
│                                          veiculo-dados.model.ts (criado)
└── environments/                     -> environment.apiUrl = localhost:3000
```

## Critérios de avaliação do PDF — onde cada um foi atendido

| Critério | Onde |
|---|---|
| Classes/funções TypeScript | Interfaces de modelo, serviços tipados |
| Modules, components e services | `LoginModule`, `HomeModule`, `DashboardModule` + services |
| Comunicação com o back-end | `LoginService`, `VehicleService` (HttpClient) |
| Bootstrap | `angular.json` (CSS/JS) + classes utilitárias nos templates |
| Diretivas `ngModel`/`ngIf`/`ngFor` | `*ngIf`/`*ngFor` em todos os componentes; formulários usam `formControl`/`formControlName` (equivalente reativo do `ngModel`) |
| RxJS (`map`, `debounceTime`, `filter`, `distinctUntilChanged`) | `dashboard.component.ts` (buscas reativas) |
