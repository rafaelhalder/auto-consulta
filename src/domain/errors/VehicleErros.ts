export class VehicleNotFoundError extends Error {
  constructor(query: string) {
    super(`Veículo não encontrado para a busca: ${query}`)
    this.name = 'VehicleNotFoundError'
  }
}

export class InvalidVehicleDataError extends Error {
  constructor(message: string) {
    super(`Dados inválidos do veículo: ${message}`)
    this.name = 'InvalidVehicleDataError'
  }
}

export class VehiclePriceUnavailableError extends Error {
  constructor(vehicleId: string) {
    super(`Preço não disponível para o veículo: ${vehicleId}`)
    this.name = 'VehiclePriceUnavailableError'
  }
}