export class Vehicle {
  constructor(
    private readonly id: string,
    private readonly model: string,
    private readonly brand: string,
    private readonly year: number,
    private readonly fipeCode?: string,
    private readonly currentPrice?: number,
    private readonly fuel?: string
  ){
  }
  getId(): string {
    return this.id;
  }
  getModel(): string {
    return this.model;
  }
  getBrand(): string {
    return this.brand;
  }
  getYear(): number {
    return this.year;
  }
  getFipeCode(): string | undefined {
    return this.fipeCode;
  }
  getCurrentPrice(): number | undefined {
    return this.currentPrice;
  }
  getFuel(): string | undefined {
    return this.fuel;
  }

  getFullName(): string {
    return `${this.brand} ${this.model} ${this.year}`;
  }

  isVintage(): boolean {
    const currentYear = new Date().getFullYear();
    return currentYear - this.year >= 25;
  }

  getAgeInYears(): number {
    const currentYear = new Date().getFullYear();
    return currentYear - this.year;
  }

  isNewCar(): boolean {
    return this.year >= new Date().getFullYear() - 2;
  }

  getCategory(): 'novo' | 'seminovo' | 'usado' | 'vintage' {
    const age = this.getAgeInYears();
    if (age <= 2) return 'novo';
    if (age <= 5) return 'seminovo';
    if (this.isVintage()) return 'vintage';
    return 'usado';
  }

  private validateYear(year: number): void {
    const currentYear = new Date().getFullYear();
    if(year < 1886 || year > currentYear) {
      throw new Error('Ano inválido para um veículo.');
    }
    if(!Number.isInteger(year)) {
      throw new Error('Ano deve ser um número inteiro.');
    }
  }

  private validateBrand(brand: string): void {
    if(brand.trim().length === 0) {
      throw new Error('Marca não pode ser vazia.');
    }
    if(brand.length < 2){
      throw new Error('Marca deve ter pelo menos 2 caracteres.');
    }
    if(brand.length > 50){
      throw new Error('Marca deve ter no máximo 50 caracteres.');
    }
  }

  private validateModel(model: string): void {
    if(model.trim().length === 0) {
      throw new Error('Modelo não pode ser vazio.');
    }
    if(model.length < 1){
      throw new Error('Modelo deve ter pelo menos 1 caractere.');
    }
    if(model.length > 100){
      throw new Error('Modelo deve ter no máximo 100 caracteres.');
    }
  }
}