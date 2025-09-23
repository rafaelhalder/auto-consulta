export class VehicleQuery {
  constructor(private readonly query: string) {
    this.validateQuery(query)
  }

  getValue(): string {
    return this.query.trim().toLowerCase()
  }

  // Extrai informações da query
  getBrand(): string | null {
    const brands = ['honda', 'toyota', 'ford', 'chevrolet', 'volkswagen', 'fiat']
    const queryLower = this.getValue()
    
    for (const brand of brands) {
      if (queryLower.includes(brand)) {
        return brand
      }
    }
    
    return null
  }

  getModel(): string | null {
    const models = ['civic', 'corolla', 'focus', 'cruze', 'jetta', 'uno']
    const queryLower = this.getValue()
    
    for (const model of models) {
      if (queryLower.includes(model)) {
        return model
      }
    }
    
    return null
  }

  getYear(): number | null {
    const yearMatch = this.query.match(/\b(19|20)\d{2}\b/)
    return yearMatch ? parseInt(yearMatch[0]) : null
  }

  private validateQuery(query: string): void {
    if (!query || typeof query !== 'string') {
      throw new Error('Query é obrigatória')
    }
    
    if (query.trim().length < 2) {
      throw new Error('Query deve ter pelo menos 2 caracteres')
    }
    
    if (query.trim().length > 100) {
      throw new Error('Query muito longa')
    }
  }
}