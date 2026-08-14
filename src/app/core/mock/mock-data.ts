/**
 * Dados fictícios usados apenas no MODO MOCK (environment.useMock = true),
 * quando não há back-end real rodando em http://localhost:3000.
 *
 * Os valores abaixo foram copiados diretamente do banco `data2.db` que veio
 * junto ao desafio (tabelas `user`, `VEHICLE` e `VEHICLEDATA`), então o
 * comportamento da aplicação em modo mock é bem próximo do que a API real
 * devolveria, uma vez que os arquivos de rota estiverem completos.
 */

// Tabela "user"
export const MOCK_USUARIOS = [
  { user_id: 1, user_name: 'admin', user_email: 'admin@ford.com', user_password: '123456', user_full_name: 'Admin' },
  { user_id: 2, user_name: 'diogo', user_email: 'diogo@ford.com', user_password: '1234', user_full_name: 'Diogo' }
];

// Tabela "VEHICLE"
export const MOCK_VEICULOS = [
  { vehicle_id: 1, vehicle_model: 'Ranger', vehicle_volumetotal: 145760, vehicle_connected: 70000, vehicle_softwareUpdates: 27550 },
  { vehicle_id: 2, vehicle_model: 'Mustang', vehicle_volumetotal: 1500, vehicle_connected: 500, vehicle_softwareUpdates: 750 },
  { vehicle_id: 3, vehicle_model: 'Territory', vehicle_volumetotal: 4560, vehicle_connected: 4000, vehicle_softwareUpdates: 3050 },
  { vehicle_id: 4, vehicle_model: 'Bronco Sport', vehicle_volumetotal: 7560, vehicle_connected: 4060, vehicle_softwareUpdates: 2050 }
];

// Tabela "VEHICLEDATA"
export const MOCK_VEICULOS_DADOS = [
  { vehicledata_id: 1, vehicledata_vin: '2FRHDUYS2Y63NHD22454', vehicledata_odometer: '23344', vehicledata_status: 'on', vehicledata_fuelLevel: '76', vehicledata_lat: '-12,2322', vehicledata_long: '-35,2314' },
  { vehicledata_id: 2, vehicledata_vin: '2RFAASDY54E4HDU34874', vehicledata_odometer: '130000', vehicledata_status: 'off', vehicledata_fuelLevel: '19', vehicledata_lat: '-12,2322', vehicledata_long: '-35,2314' },
  { vehicledata_id: 3, vehicledata_vin: '2FRHDUYS2Y63NHD22455', vehicledata_odometer: '50000', vehicledata_status: 'on', vehicledata_fuelLevel: '90', vehicledata_lat: '-12,2322', vehicledata_long: '-35,2314' },
  { vehicledata_id: 4, vehicledata_vin: '2RFAASDY54E4HDU34875', vehicledata_odometer: '10000', vehicledata_status: 'off', vehicledata_fuelLevel: '25', vehicledata_lat: '-12,2322', vehicledata_long: '-35,2314' },
  { vehicledata_id: 5, vehicledata_vin: '2FRHDUYS2Y63NHD22654', vehicledata_odometer: '23544', vehicledata_status: 'on', vehicledata_fuelLevel: '76', vehicledata_lat: '-12,2322', vehicledata_long: '-35,2314' }
];
