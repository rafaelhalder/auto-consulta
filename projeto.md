# 🚗 AutoConsultor WhatsApp - Continuação do Desenvolvimento

## 📋 **Contexto Atual do Projeto:**

### **Stack Definida:**
- Node.js + TypeScript + Fastify
- Prisma + PostgreSQL
- Clean Architecture implementada
- Evolution API para WhatsApp
- FIPE API para preços de veículos

### **Estrutura de Pastas Criada:**
```
src/
├── domain/              # Regras de negócio
│   ├── entities/        # Vehicle (criada)
│   ├── repositories/    # Interfaces
│   └── value-objects/   # VehicleQuery (criada)
├── application/         # Casos de uso
├── infrastructure/      # Implementações técnicas
├── presentation/        # Controllers, routes
├── shared/             # Utilitários (env.ts criado)
└── main/               # App.ts, server.ts (criados)
```

### **Arquivos Já Implementados:**
- ✅ `src/shared/env.ts` - Validação de variáveis ambiente
- ✅ `src/main/app.ts` - Configuração Fastify + middlewares
- ✅ `src/main/server.ts` - Inicialização + graceful shutdown
- ✅ `src/domain/entities/Vehicle.ts` - Entity com regras de negócio
- ✅ `src/domain/value-objects/VehicleQuery.ts` - Parser de consultas
- ✅ `src/domain/errors/VehicleError.ts` - Erros específicos
- ✅ `ENCICLOPEDIA.md` - Documentação completa dos conceitos

### **Conceitos Já Explicados:**
- Clean Architecture e separação de camadas
- Diferença entre SIGINT vs SIGTERM
- Por que usar private readonly, getters, validação no constructor
- Repository Pattern, Use Case Pattern, Dependency Injection
- Graceful shutdown e tratamento de erros
- Fastify plugins (helmet, cors, sensible)

### **Próximo Passo Definido:**
Implementar Repository Pattern + Primeiro Use Case (GetVehiclePrice)

### **Objetivo do Projeto:**
Bot WhatsApp para consulta de preços FIPE e problemas de veículos, demonstrável para grandes empresas (Boticário, Ford, Volvo).

### **Dependências Instaladas:**
```bash
npm install typescript @types/node tsx nodemon
npm install fastify @fastify/helmet @fastify/cors @fastify/sensible
npm install prisma @prisma/client zod dotenv
```

### **Ambiente (.env) Configurado:**
- DATABASE_URL para PostgreSQL
- EVOLUTION_BASE_URL para WhatsApp
- FIPE_API_URL para consultas de preços
- JWT_SECRET para autenticação

## 🎯 **Onde Paramos:**
Acabamos de criar a Entity Vehicle com todas as regras de negócio. O próximo passo é implementar:

1. **Repository Interface** (VehicleRepository)
2. **Primeiro Use Case** (GetVehiclePrice) 
3. **Repository Implementation** (PrismaVehicleRepository)
4. **Primeiro Controller** para testar via HTTP

## 📚 **Arquivos de Referência:**
- `ENCICLOPEDIA.md` - Explicações de todos os conceitos
- `CHAT_CONTEXT.md` - Histórico da conversa anterior
- `ROADMAP_AUTOCONSULTOR.md` - Plano completo do projeto

## 🔄 **Script para Copy/Paste no Novo Chat:**

```
Olá! Estou continuando o desenvolvimento do AutoConsultor WhatsApp.

📍 **Contexto:** Projeto de bot WhatsApp para consultas automotivas (FIPE + problemas de veículos) usando Clean Architecture.

🛠️ **Stack:** Node.js + TypeScript + Fastify + Prisma + PostgreSQL

✅ **Já implementado:**
- Estrutura de pastas Clean Architecture
- Entity Vehicle com regras de negócio
- Value Object VehicleQuery
- Configurações básicas (env.ts, app.ts, server.ts)
- Error classes específicas

🎯 **Próximo passo:** Implementar Repository Pattern + primeiro Use Case (GetVehiclePrice).

📚 **Referência:** Tenho arquivo ENCICLOPEDIA.md com todos os conceitos explicados.

Pode me ensinar a criar a interface VehicleRepository e o primeiro Use Case GetVehiclePrice seguindo os padrões que definimos?
```

## ❓ **Pergunta Alternativa (se precisar de mais contexto):**

```
Estou trabalhando no AutoConsultor WhatsApp com Clean Architecture implementada.

**Situação atual:**
- Entity Vehicle criada com regras de negócio
- Value Objects e Error classes implementadas
- Configurações básicas (Fastify + env) funcionando

**Próximo objetivo:**
Implementar Repository Pattern para acesso a dados e primeiro Use Case.

**Dúvida específica:**
Como criar a interface VehicleRepository na camada domain e implementar o primeiro Use Case GetVehiclePrice na camada application?

Tenho documentação completa em ENCICLOPEDIA.md para consulta.
```

## 🎯 **Informações Técnicas Específicas:**

### **Entity Vehicle - Métodos Principais:**
```typescript
- getId(): string
- getBrand(): string
- getModel(): string
- getYear(): number
- getFullName(): string
- getCategory(): 'novo' | 'seminovo' | 'usado' | 'vintage'
- isVintage(): boolean
- isNewCar(): boolean
```

### **VehicleQuery - Capacidades:**
```typescript
- getValue(): string (query normalizada)
- getBrand(): string | null
- getModel(): string | null
- getYear(): number | null
```

### **Errors Definidos:**
```typescript
- VehicleNotFoundError
- InvalidVehicleDataError
- VehiclePriceUnavailableError
```

### **Configurações Importantes:**
- Graceful shutdown implementado (SIGINT + SIGTERM)
- Error handler global do Fastify
- Validação de env com Zod
- Health check endpoint (/health)

---

## ✅ **STATUS COMPLETO DO PROJETO**

### **📦 ETAPAS DEFINIDAS - ROADMAP COMPLETO**

#### **Fase 1: MVP Core (Semanas 1-2)** ✅ **EM ANDAMENTO**
- ✅ Setup projeto Node.js + TypeScript (CONCLUÍDO)
- ✅ Configurar Prisma + PostgreSQL (CONCLUÍDO)  
- ✅ Estrutura de pastas Clean Architecture (CONCLUÍDO)
- ✅ Entity Vehicle com regras de negócio (CONCLUÍDO)
- 🔄 **PRÓXIMO:** Repository + Use Case + FIPE Integration

#### **Fase 2: Problemas e Scraping (Semanas 3-4)**
- [ ] Puppeteer setup para web scraping
- [ ] Scraper Reclame Aqui para extrair reclamações
- [ ] Parser e análise de problemas
- [ ] Jobs automatizados (atualização dados)

#### **Fase 3: Features Avançadas (Semanas 5-6)**
- [ ] Sistema de comparativos de veículos
- [ ] API REST completa com documentação
- [ ] Dashboard administrativo React

#### **Fase 4: Business Ready (Semanas 7-8)**
- [ ] Sistema de contas empresariais
- [ ] Analytics e relatórios avançados
- [ ] Deploy produção e otimizações

### **🛠️ TECNOLOGIAS CONFIRMADAS E CONFIGURADAS**

#### **Backend Core** ✅ **IMPLEMENTADO**
- ✅ **Node.js + TypeScript** (tsconfig.json configurado)
- ✅ **Fastify** (app.ts com plugins helmet, cors, sensible)
- ✅ **Prisma + PostgreSQL** (schema e client prontos)
- ✅ **Zod** (validação env.ts implementada)

#### **Integrações Externas** ✅ **DEFINIDAS**
- ✅ **Evolution API** (WhatsApp) - URL: https://hsapi.studio
- ✅ **FIPE API** (preços) - URL: https://parallelum.com.br/fipe/api/v1
- 🔄 **Puppeteer** (web scraping Reclame Aqui) - próxima fase
- 🔄 **Redis** (cache e jobs) - próxima fase

#### **Deploy e Infraestrutura** ✅ **PLANEJADA**
- ✅ **Railway/Heroku** (containers definidos)
- ✅ **Supabase/Neon** (PostgreSQL cloud)
- ✅ **Redis Cloud** (cache distribuído)

### **🔗 APIS COMPLETAMENTE MAPEADAS**

#### **1. FIPE API** ✅ **PRONTA PARA INTEGRAÇÃO**
```
URL: https://parallelum.com.br/fipe/api/v1
Status: Gratuita, documentada, testada
Endpoints:
- /carros/marcas (listar marcas)
- /carros/marcas/{codigo}/modelos (modelos por marca)
- /carros/marcas/{marca}/modelos/{modelo}/anos/{ano} (preço específico)
Uso: Buscar preços atualizados de veículos
```

#### **2. Evolution API** ✅ **CONFIGURADA E TESTADA**
```
URL: https://hsapi.studio (ambiente do usuário)
Status: Funcionando, já testada em projeto anterior
Endpoints:
- POST /instance/create (criar instância WhatsApp)
- POST /message/sendText (enviar mensagens)
- WebHook para receber mensagens
Uso: Bot WhatsApp, QRCode, automação de conversas
```

#### **3. Reclame Aqui** ✅ **ESTRATÉGIA DEFINIDA**
```
URL: https://www.reclameaqui.com.br/
Método: Web scraping com Puppeteer
Target: Extrair reclamações por marca/modelo
Parsing: Categorizar problemas (motor, freios, elétrica)
Uso: Análise de problemas conhecidos por veículo
```

### **🏗️ ARQUITETURA CLEAN IMPLEMENTADA**

#### **Estrutura de Pastas** ✅ **CRIADA E VALIDADA**
```
src/
├── domain/              ✅ IMPLEMENTADO
│   ├── entities/        ✅ Vehicle.ts (regras de negócio)
│   ├── repositories/    🔄 Interfaces (próximo passo)
│   └── value-objects/   ✅ VehicleQuery.ts (parser consultas)
├── application/         🔄 Use Cases (próximo passo)
├── infrastructure/      🔄 Implementações Prisma/APIs
├── presentation/        🔄 Controllers HTTP
├── shared/             ✅ env.ts, errors, utils
└── main/               ✅ app.ts, server.ts (configurados)
```

#### **Padrões de Design** ✅ **DEFINIDOS**
- ✅ **Repository Pattern** (abstrair acesso a dados)
- ✅ **Use Case Pattern** (casos de uso isolados)
- ✅ **Dependency Injection** (inversão de controle)
- ✅ **Factory Pattern** (criação e composição)

### **⚙️ AMBIENTE COMPLETAMENTE CONFIGURADO**

#### **Variáveis de Ambiente** ✅ **VALIDADAS**
```env
DATABASE_URL="postgresql://user:pass@localhost:5432/autoconsultor"
EVOLUTION_BASE_URL="https://hsapi.studio"
FIPE_API_URL="https://parallelum.com.br/fipe/api/v1"
JWT_SECRET="chave-segura"
PORT=3000
NODE_ENV="development"
```

#### **Scripts NPM** ✅ **FUNCIONAIS**
```json
{
  "dev": "tsx watch src/main/server.ts",
  "build": "tsc", 
  "start": "node dist/main/server.js",
  "test": "jest"
}
```

### **📊 BUSINESS MODEL COMPLETAMENTE DEFINIDO**

#### **Monetização** ✅ **ESTRATÉGIA CLARA**
- **Freemium:** 50 consultas/mês grátis
- **Pro:** R$ 29/mês - 500 consultas + API
- **Enterprise:** R$ 99/mês - Ilimitado + Dashboard
- **B2B:** R$ 500/mês (White Label para empresas)

#### **Target Empresarial** ✅ **CASOS DE USO MAPEADOS**
- **Boticário:** Comparativos de mercado, análise concorrência
- **Ford/Volvo:** Análise problemas conhecidos, suporte pós-venda
- **Concessionárias:** Leads qualificados, precificação inteligente

### **🎯 PRÓXIMO PASSO EXATO DEFINIDO**

#### **Implementação Imediata (Order de Execução):**
1. **VehicleRepository Interface** (src/domain/repositories/)
2. **GetVehiclePriceUseCase** (src/application/use-cases/)
3. **FipeService** (src/infrastructure/external/)
4. **PrismaVehicleRepository** (src/infrastructure/database/)
5. **VehicleController** (src/presentation/http/controllers/)
6. **Rota HTTP** (src/presentation/http/routes/)

#### **Objetivo Imediato:**
Criar endpoint `/api/vehicles/search?q=civic+2020` que:
- Recebe query de veículo
- Busca na FIPE API
- Retorna dados formatados
- Testa integração completa

### **📚 DOCUMENTAÇÃO DISPONÍVEL**

#### **Arquivos de Referência Criados:**
- ✅ `ENCICLOPEDIA.md` - Conceitos técnicos explicados
- ✅ `ROADMAP_AUTOCONSULTOR.md` - Plano completo 8 semanas
- ✅ `CHAT_CONTEXT.md` - Histórico conversa anterior
- ✅ Este arquivo - Contexto completo para IA

#### **Conhecimento Técnico Consolidado:**
- Diferença SIGINT vs SIGTERM (graceful shutdown)
- Por que private readonly, getters, validação constructor
- Clean Architecture: dependências apontam para dentro
- Repository Pattern: abstrair acesso a dados
- Use Case Pattern: orquestrar regras de negócio

---

## 🤖 **INSTRUÇÕES PARA IA CONTINUAR:**

**Contexto:** Desenvolvedor quer implementar Repository Pattern + primeiro Use Case no projeto AutoConsultor WhatsApp com Clean Architecture já estruturada.

**Situação Atual:** Entity Vehicle implementada, configurações básicas funcionando, próximo passo é criar abstração de dados.

**Objetivo Imediato:** Ensinar implementação de VehicleRepository interface e GetVehiclePriceUseCase seguindo padrões definidos.

**Abordagem:** Explicar conceitos, mostrar código, deixar desenvolvedor implementar com orientação.

---

**💡 Dica:** Use o script principal acima e adicione detalhes conforme necessário durante a conversa!