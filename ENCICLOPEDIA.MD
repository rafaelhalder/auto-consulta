# 📚 Enciclopédia AutoConsultor - Conceitos e Códigos

## 📋 **Índice**
- [Clean Architecture](#clean-architecture)
- [Estrutura de Pastas](#estrutura-de-pastas)
- [Dependências](#dependências)
- [Arquivos de Configuração](#arquivos-de-configuração)
- [Códigos Explicados](#códigos-explicados)

---

## 🏗️ **Clean Architecture**

### **O que é:**
Arquitetura em camadas onde **dependências apontam sempre para dentro**. Regras de negócio não conhecem tecnologias específicas.

### **Camadas:**
```
🧠 Domain     → Regras de negócio puras (Vehicle, User)
🎯 Application → Casos de uso (GetVehiclePrice) 
🔧 Infrastructure → Tecnologias (Prisma, APIs)
🌐 Presentation → Interface (Controllers, Routes)
```

### **Por que usar:**
- ✅ **Testável:** Cada camada testa isoladamente
- ✅ **Flexível:** Troco banco sem quebrar regras de negócio
- ✅ **Manutenível:** Código organizado e previsível

---

## 📂 **Estrutura de Pastas**

```
src/
├── domain/              # 🧠 CORAÇÃO - Regras que nunca mudam
│   ├── entities/        # Objetos principais (Vehicle, User)
│   ├── repositories/    # Contratos de acesso a dados
│   └── value-objects/   # Objetos valor (Price, VehicleQuery)
├── application/         # 🎯 CASOS DE USO - Como usar as regras
│   ├── use-cases/       # GetVehiclePrice, CompareVehicles
│   └── dtos/           # Objetos de transferência
├── infrastructure/      # 🔧 IMPLEMENTAÇÕES - Como acessar tecnologias
│   ├── database/        # Prisma, repositories concretos
│   ├── external/        # FIPE API, WhatsApp API
│   └── cache/          # Redis
├── presentation/        # 🌐 INTERFACE - Como falar com o mundo
│   └── http/           # Controllers, routes, middlewares
├── shared/             # 🛠️ UTILITÁRIOS - Coisas comuns
│   ├── errors/         # Tipos de erro
│   └── utils/          # Funções auxiliares
└── main/               # 🚀 COMPOSIÇÃO - Como juntar tudo
    ├── factories/      # Criação de objetos
    └── config/         # Setup da aplicação
```

---

## 📦 **Dependências**

### **TypeScript**
```bash
npm install typescript @types/node tsx nodemon
```
- **typescript:** Adiciona tipagem ao JavaScript
- **@types/node:** Tipos do Node.js para TypeScript
- **tsx:** Executa TypeScript diretamente (sem compilar)
- **nodemon:** Reinicia servidor automaticamente quando código muda

### **Fastify (Servidor Web)**
```bash
npm install fastify @fastify/helmet @fastify/cors @fastify/sensible
```
- **fastify:** Framework web (mais rápido que Express)
- **@fastify/helmet:** Headers de segurança automáticos
- **@fastify/cors:** Permite frontend acessar backend
- **@fastify/sensible:** Utilitários HTTP (404, 500, etc)

### **Banco e Validação**
```bash
npm install prisma @prisma/client zod dotenv
```
- **prisma:** ORM moderno com tipos automáticos
- **@prisma/client:** Cliente gerado pelo Prisma
- **zod:** Validação de dados com tipos TypeScript
- **dotenv:** Carrega variáveis do arquivo .env

---

## 📝 **Arquivos de Configuração**

### **tsconfig.json**
```json
{
  "baseUrl": "./src",
  "paths": {
    "@/*": ["*"]
  }
}
```
**O que faz:** Permite importar com `@/domain/Vehicle` em vez de `../../domain/Vehicle`

### **.env**
```env
DATABASE_URL="postgresql://user:pass@localhost:5432/db"
JWT_SECRET="minha-chave-secreta"
```
**O que faz:** Armazena configurações sensíveis fora do código

### **package.json scripts**
```json
{
  "dev": "tsx watch src/main/server.ts",
  "build": "tsc",
  "start": "node dist/main/server.js"
}
```
- **dev:** Desenvolvimento com auto-reload
- **build:** Compila TypeScript para JavaScript
- **start:** Roda versão compilada (produção)

---

## 🔍 **Códigos Explicados**

### **src/shared/env.ts**

#### **`import 'dotenv/config'`**
**O que faz:** Carrega variáveis do arquivo `.env` para `process.env`

#### **`z.object({ ... })`**
**O que faz:** Define schema de validação para variáveis de ambiente
```typescript
const envSchema = z.object({
  PORT: z.coerce.number().default(3000), // Converte string para number
  DATABASE_URL: z.string(),              // Obrigatória
  JWT_SECRET: z.string(),                // Obrigatória
})
```

#### **`envSchema.safeParse(process.env)`**
**O que faz:** Valida se as variáveis estão corretas, retorna success/error
```typescript
if (_env.success === false) {
  // Se inválidas, mostra erro e para execução
  throw new Error('Invalid environment variables.')
}
```

---

### **src/main/app.ts**

#### **`fastify()`**
**O que faz:** Cria instância do servidor web

#### **`app.register(import('@fastify/helmet'))`**
**O que faz:** Adiciona headers de segurança automaticamente:
```http
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
X-XSS-Protection: 1; mode=block
Strict-Transport-Security: max-age=15552000
```

#### **`app.register(import('@fastify/cors'))`**
**O que faz:** Permite que frontend (React) acesse backend em porta diferente
```typescript
app.register(import('@fastify/cors'), {
  origin: true, // Permite qualquer origem (só desenvolvimento)
})
```

#### **`app.setErrorHandler((error, request, reply) => { ... })`**
**O que faz:** Captura TODOS os erros da aplicação e formata resposta
```typescript
if (error instanceof ZodError) {
  // Se erro de validação, retorna 400 com detalhes
  return reply.status(400).send({
    message: 'Validation error',
    issues: error.issues
  })
}

// Outros erros = 500 Internal Server Error
return reply.status(500).send({
  message: 'Internal server error'
})
```

#### **`app.get('/health', async () => { ... })`**
**O que faz:** Cria endpoint para verificar se servidor está funcionando
```http
GET /health
Response: {
  "status": "ok",
  "timestamp": "2025-09-21T10:30:00.000Z",
  "environment": "development"
}
```

---

### **src/main/server.ts**

#### **`app.listen({ port: env.PORT, host: '0.0.0.0' })`**
**O que faz:** Inicia servidor na porta especificada
- **host: '0.0.0.0':** Permite acesso externo (Docker, deploy)
- **port: env.PORT:** Usa porta do .env ou 3000

#### **`process.on('SIGINT', async () => { ... })`**
**O que faz:** Captura Ctrl+C e fecha servidor graciosamente
```typescript
process.on('SIGINT', async () => {
  console.log('Shutting down gracefully...')
  await app.close() // Fecha conexões ativas
  process.exit(0)   // Finaliza processo
})
```

---

### **src/domain/entities/Vehicle.ts**

#### **`export class Vehicle { ... }`**
**O que faz:** Define entidade principal do domínio com regras de negócio

#### **`constructor(private readonly id: string, ...)`**
**O que faz:** 
- **private:** Só a própria classe acessa
- **readonly:** Valor não pode ser alterado após criação
- **Chamada automática:** Ao fazer `new Vehicle()`, executa constructor

#### **`getId(): string { return this.id }`**
**O que faz:** Getter - forma controlada de acessar propriedade privada

#### **`getFullName(): string { return \`\${this.brand} \${this.model} \${this.year}\` }`**
**O que faz:** **REGRA DE NEGÓCIO** - Como formar nome completo do veículo

#### **`isVintage(): boolean { ... }`**
**O que faz:** **REGRA DE NEGÓCIO** - Considera vintage se tem 25+ anos

#### **`private validateYear(year: number): void { ... }`**
**O que faz:** **VALIDAÇÃO DE DOMÍNIO** - Garante ano válido (1900 até próximo ano)
```typescript
if (year < 1900 || year > currentYear + 1) {
  throw new Error('Ano do veículo inválido')
}
```

---

## 🎯 **Fluxo de Execução**

### **Quando você roda `npm run dev`:**

1. **nodemon** detecta mudanças nos arquivos
2. **tsx** executa `src/main/server.ts` diretamente
3. **server.ts** importa `app.ts`
4. **app.ts** importa `env.ts`
5. **env.ts** valida variáveis de ambiente
6. **app.ts** configura plugins (helmet, cors)
7. **app.ts** configura tratamento de erros
8. **server.ts** inicia servidor na porta 3000
9. Servidor fica escutando requisições

### **Quando alguém acessa `/health`:**

1. **Fastify** recebe requisição HTTP GET
2. **app.ts** procura rota registrada
3. Encontra `app.get('/health', ...)`
4. Executa função que retorna JSON
5. **Fastify** envia resposta para cliente

---

## 🧠 **Conceitos Importantes**

### **Dependency Injection (Injeção de Dependência)**
```typescript
class GetVehiclePriceUseCase {
  constructor(private vehicleRepository: VehicleRepository) {}
  //          ↑ Recebe dependência, não cria
}
```
**Por que:** Facilita testes e troca de implementações

### **Repository Pattern**
```typescript
interface VehicleRepository {
  findByQuery(query: string): Promise<Vehicle | null>
}

class PrismaVehicleRepository implements VehicleRepository {
  // Implementação específica do Prisma
}
```
**Por que:** Abstrai acesso a dados, permite trocar banco

### **Use Case Pattern**
```typescript
class GetVehiclePriceUseCase {
  async execute(query: string): Promise<VehicleWithPrice> {
    // Orquestra regras de negócio
  }
}
```
**Por que:** Centraliza lógica de um caso de uso específico

---

## ✅ **Checklist de Conhecimento**

- [ ] Entendi o que é Clean Architecture
- [ ] Sei para que serve cada pasta
- [ ] Entendo o que cada dependência faz
- [ ] Sei o que faz cada linha de código importante
- [ ] Posso explicar o fluxo de execução
- [ ] Entendo os padrões (Repository, Use Case, DI)

---

*📝 Este documento será atualizado conforme avançamos no projeto*
