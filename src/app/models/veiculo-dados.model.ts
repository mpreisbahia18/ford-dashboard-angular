/**
 * Modelo dos dados detalhados de um veículo (tabela do Passo 11).
 * Não foi fornecido um arquivo de modelo para isso no desafio (só vieram
 * usuario.model.ts e veiculo.model.ts), então este modelo foi criado com
 * base no protótipo da Figura 3 do PDF (colunas: Código - Vin, Odômetro,
 * Nível de Combustível, Status, Lat., Long.) e nas colunas da tabela
 * VEHICLEDATA encontradas em data2.db.
 */
export interface VeiculoDados {
  vin: string;
  odometro: number | string;
  nivelCombustivel: number | string;
  status: string;
  lat: number | string;
  long: number | string;
}
