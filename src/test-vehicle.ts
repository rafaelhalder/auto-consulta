import { Vehicle } from './domain/entities/Vehicle'
import { VehicleQuery } from './domain/value-objects/vehicleQuery'

// Teste da Entity
try {
  const vehicle = new Vehicle(
    '1',
    'Honda',
    'Civic',
    2020,
    'abc123',
    85000,
    'flex'
  )

  console.log('✅ Vehicle criado:', vehicle.getFullName())
  console.log('📅 Categoria:', vehicle.getCategory())
  console.log('🏆 É novo?', vehicle.isNewCar())
  console.log('🏺 É vintage?', vehicle.isVintage())

} catch (error) {
  if (error instanceof Error) {
    console.error('❌ Erro:', error.message)
  } else {
    console.error('❌ Erro desconhecido:', error)
  }
}

// Teste do Value Object
try {
  const query = new VehicleQuery('honda civic 2020')
  
  console.log('🔍 Query:', query.getValue())
  console.log('🏭 Marca:', query.getBrand())
  console.log('🚗 Modelo:', query.getModel())
  console.log('📅 Ano:', query.getYear())

} catch (error) {
  if (error instanceof Error) {
    console.error('❌ Erro:', error.message)
  } else {
    console.error('❌ Erro desconhecido:', error)
  }
}