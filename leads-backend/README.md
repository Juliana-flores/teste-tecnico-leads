# CNPJ & Leads Intel - NestJS Backend Core

Este é o core backend da plataforma **CNPJ & Leads Intel**, construído em [NestJS](https://nestjs.com/) com TypeScript, estruturado sob os princípios de **SOLID**, **Clean Architecture** (Ports & Adapters) e **Clean Code** para prover APIs de consulta de CNPJ e inteligência de leads estatisticamente priorizados.

---

## 🚀 1. Instruções de Instalação

Certifique-se de ter o [Node.js](https://nodejs.org/) (v18 ou superior) instalado em sua máquina.

1. Navegue para o diretório do backend:
   ```bash
   cd leads-backend
   ```

2. Instale todas as dependências do projeto:
   ```bash
   npm install
   ```

---

## ⚙️ 2. Variáveis de Ambiente Necessárias

O NestJS utiliza variáveis de ambiente para definir as portas e o endereço base da API externa.

1. No diretório raiz `leads-backend`, crie um arquivo `.env` baseado no arquivo `.env-example` já disponível no projeto:
   ```bash
   cp .env-example .env
   ```

2. Verifique se as variáveis do `.env` estão configuradas adequadamente:
   ```env
   PORT=3001
   BRASIL_API_BASE_URL=https://brasilapi.com.br/api/cnpj/v1
   ```

---

## 💻 3. Como Rodar Localmente

### Modo de Desenvolvimento (Watch Mode)
Para rodar a aplicação localmente com reinicialização automática a cada alteração de código:
```bash
npm run start:dev
```
O backend iniciará o servidor e a API estará acessível em: `http://localhost:3001/api/`

### Documentação Interativa (Swagger UI)
Uma vez que o servidor estiver rodando, você pode acessar a documentação interativa com todos os schemas e simulações na URL:
`http://localhost:3001/api/docs`

### Modo de Produção (Build)
Para compilar a aplicação TypeScript em arquivos JavaScript otimizados na pasta `dist/`:
```bash
npm run build
```

Para rodar o build compilado de produção:
```bash
npm run start:prod
```

---

## 🤖 4. Se e Como a IA te ajudou a construir essa solução?

Esta solução foi desenvolvida em modelo de **Pair Programming com a IA Antigravity** e especificações detalhadas sobre as regras de negócio e de interface. A assistência foi essencial para garantir padrões avançados de design no NestJS:
* **Estruturação do Decorador Customizado `@IsCNPJ`**: Auxiliou no desenvolvimento de um validador declarativo para class-validator, que remove caracteres não numéricos e roda o algoritmo de validação do CNPJ.
* **Refatoração para Portas e Adaptadores**: Ajudou a isolar as chamadas do Axios e tratamento de exceções de redes em um Gateway dedicado (`BrasilApiGateway`).
* **Conformidade com TypeScript 5+**: Auxiliou na configuração fina de declarações de tipo e imports estritos para satisfazer regras como `verbatimModuleSyntax` durante builds de produção.

---

## 🧠 5. Decisões de Projeto e Justificativas

1. **Validação Declarativa na Borda da API via DTOs**:
   * **Justificativa**: Substituição do uso de interfaces básicas em requests por classes DTO (`LeadInputDto`) decoradas com `class-validator`. Isso garante que requisições malformadas ou com CNPJs inválidos sejam interceptadas e respondidas com **400 Bad Request** antes mesmo de tocarem a camada de serviço, economizando processamento de CPU e chamadas a APIs parceiras.

2. **Isolamento de Infraestrutura (Gateway Pattern)**:
   * **Justificativa**: Criação do `BrasilApiGateway` para encapsular a comunicação via Axios e traduzir status HTTP externos (como `404` ou `429`) em exceções amigáveis do NestJS. Isso impede que alterações na API externa quebrem as regras do negócio e facilita a migração futura para outros provedores de dados sem afetar a lógica central.

3. **Arquitetura Modular NestJS**:
   * **Justificativa**: Agrupamento da lógica de leads dentro da pasta de módulos `modules/leads/`, separando DTOs, Gateways e Serviços. Essa estrutura modular garante escalabilidade caso a aplicação ganhe novos escopos no futuro (como gestão de usuários, relatórios, etc.).

4. **Filtro Global de Exclusão de Boilerplates no Swagger**:
   * **Justificativa**: Uso de `@ApiExcludeController()` no `AppController` raiz. Isso remove endpoints genéricos ("Hello World") da documentação, apresentando aos desenvolvedores integradores apenas as rotas válidas de negócios sob a tag `leads`.

---

## ⏱️ 6. Tempo Gasto na Execução do Desafio

O tempo total de planejamento de dados, modelagem de DTOs, implementação do gateway e refatoração arquitetural foi de aproximadamente **14 horas úteis** de desenvolvimento e testes.

---

## 🔮 7. Se tivesse mais tempo, o que teria feito?

Se tivesse mais tempo para evoluir a aplicação, teria implementado:
1. **Camada de Caching (Redis/Memory-Cache)**: Salvar as respostas da Receita Federal em um banco Redis por 24 horas. Isso reduziria drasticamente a quantidade de requisições externas para o mesmo CNPJ, blindando a plataforma contra o erro `429 (Too Many Requests)` de provedores parceiros.
2. **Rate Limiting (NestJS Throttler)**: Implementar uma camada de proteção por IP para evitar ataques de força bruta.
3. **Testes Unitários e e2e Robustos**: Implementação de testes automatizados com Jest e Supertest para simular fluxos completos de validação e requisições HTTP mockadas.
4. **Deploy em ambientes de homologação e produção**: Fazer o deploy da aplicação nos ambientes de produção e homologação para que possa ser acessada por outros usuários.
5. **Autenticação e Autorização**: Implementar um sistema de autenticação e autorização para proteger a aplicação.
