export const environment = {
  production: true,
  // URL base da API REST do back-end da FORD.
  // Conforme instruções do desafio: "npm install" + "npm start" na pasta da API,
  // que sobe o servidor em http://localhost:3000
  apiUrl: 'http://localhost:3000',

  // Quando true, o MockInterceptor responde no lugar da API real (útil
  // enquanto os arquivos de rota que faltaram no .zip não são obtidos).
  // Assim que a API estiver rodando de verdade, troque para false.
  //
  // IMPORTANTE: este projeto não usa fileReplacements no angular.json, ou
  // seja, ESTE arquivo (environment.ts) é o que vale tanto para "npm start"
  // quanto para "npm run build" — não existe uma versão "de produção"
  // separada sendo trocada automaticamente.
  useMock: true
};
