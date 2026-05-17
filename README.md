# 🏢 CNPJ & Leads Intel - Plataforma de Qualificação de Leads

Esta plataforma stateless de enriquecimento de leads e qualificação corporativa foi projetada e implementada utilizando alto rigor de arquitetura de software, entregando uma interface integrada a um core backend desacoplado.

O projeto é estruturado em um **Monorepo** contendo o portal de visualização e painel de dados (Frontend - baseado em npm workspaces) e o motor de inteligência e proxy de dados oficiais (Backend - baseado em NestJS).

---

## 📂 1. Estrutura do Repositório

```markdown
teste-tecnico-leads/ (Raiz do repositório)
├── leads-backend/         # Servidor de API (NestJS + Swagger + Axios)
│   ├── src/
│   │   ├── main.ts        # Ponto de entrada do NestJS (Configura Swagger e Cors)
│   │   ├── app.module.ts  # Módulo principal da aplicação
│   │   ├── interfaces/    # Contratos e tipos de dados de leads e CNPJ
│   │   ├── utils/         # Utilitários de priorização, enriquecimento e Regex
│   │   ├── validator/     # Validadores de classe customizados (ex: @IsCNPJ)
│   │   └── modules/
│   │       └── leads/     # Módulo encapsulado de negócios (Leads)
│   │           ├── leads.controller.ts  # Controladores e rotas de qualificação/enriquecimento
│   │           ├── leads.service.ts     # Motor de regras de negócio, score e qualificação
│   │           ├── dto/                 # DTOs de entrada e validação (LeadInputDto)
│   │           └── gateways/            # Adaptadores externos (BrasilApiGateway)
│   └── package.json
├── leads-frontend/        # Portal Web SPA (React + TypeScript + Vite + npm Workspaces)
│   ├── package.json       # Gerenciador de Workspaces e scripts globais
│   ├── apps/
│   │   └── leads-web/     # A aplicação web consumidora principal (Vite React)
│   │       ├── src/
│   │       │   ├── App.tsx          # Orquestrador visual
│   │       │   ├── main.tsx         # Entrada SPA
│   │       │   └── hooks/
│   │       │       └── useLeadEnrichment.ts  # Hook de orquestração do formulário/API
│   └── packages/
│       ├── interface/     # Tipos e contratos de dados puros
│       ├── api/           # Requisições HTTP (Axios) e LeadsService
│       └── ui/            # Biblioteca de componentes visuais reutilizáveis
│           └── src/components/
│               ├── forms/          # SearchForm
│               ├── lead-details/   # CompanyInfo, ContactAndIntelligence, QsaList, etc.
│               └── ui/             # ScoreCircle
└── README.md              # Este guia unificado de configuração e arquitetura
```

---

## 🚀 2. Como Rodar a Plataforma Localmente

Para iniciar o projeto em sua máquina local, certifique-se de ter o [Node.js](https://nodejs.org/) (v18 ou superior) instalado e siga os passos abaixo para inicializar ambos os serviços.

### Passo 1: Configurar e Rodar o Backend (NestJS)

1. Navegue para a pasta do backend:
   ```bash
   cd leads-backend
   ```
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Crie um arquivo de variáveis de ambiente `.env` copiando o exemplo existente:
   ```bash
   cp .env-example .env
   ```
   *(O conteúdo do `.env` padrão utilizará a porta `3001` e a URL da BrasilAPI para consulta).*
4. Inicie o servidor em modo de desenvolvimento:
   ```bash
   npm run start:dev
   ```
   * O backend estará ativo em: `http://localhost:3001/api`
   * A documentação interativa das APIs estará ativa via **Swagger UI** em: `http://localhost:3001/api/docs`

---

### Passo 2: Configurar e Rodar o Frontend (React - npm Workspaces)

1. Abra uma nova janela de terminal e navegue para a pasta do frontend:
   ```bash
   cd leads-frontend
   ```
2. Instale as dependências de todo o monorepo de forma unificada:
   ```bash
   npm install
   ```
3. Crie o arquivo `.env` de conexão com o backend dentro da aplicação web:
   ```bash
   cp apps/leads-web/.env-example apps/leads-web/.env
   ```
   *(Certifique-se de que a variável `VITE_API_BASE_URL` está apontando para o backend local `http://localhost:3001/api`).*
4. Inicie o servidor de desenvolvimento a partir da raiz do frontend:
   ```bash
   npm run dev
   ```
   * O portal web estará disponível em seu navegador em: `http://localhost:5173/` (ou 5174 se a porta 5173 estiver ocupada).

---

## ⚙️ 3. Variáveis de Ambiente Necessárias

### Backend (`leads-backend/.env`)
* `PORT`: Porta de escuta da API NestJS (Padrão: `3001`).
* `BRASIL_API_BASE_URL`: Endereço base de consulta ao proxy de dados (Padrão: `https://brasilapi.com.br/api/cnpj/v1`).

### Frontend (`leads-frontend/apps/leads-web/.env`)
* `VITE_API_BASE_URL`: Endereço da API do backend NestJS (Padrão: `http://localhost:3001/api`).

---

## 🧠 4. Decisões de Projeto e Justificativas

A plataforma foi projetada seguindo padrões de engenharia de software para garantir escalabilidade, testabilidade e facilidade de manutenção:

### A. Frontend
* **Arquitetura de Monorepo com Workspaces npm**: Divisão do código em pacotes locais independentes (`@leads/interface`, `@leads/api`, `@leads/ui`) sob a raiz do projeto e consumo modular dentro da aplicação `@leads/web`. Isso elimina acoplamentos fortes, reduz o volume de código por arquivo e permite evoluir componentes ou APIs sem impactos laterais.
* **Separação de Efeitos Colaterais (React Custom Hooks)**: Concentração do controle de estados, máscaras de formulário, fallback de e-mail corporativo em CNPJs sem dados de correio eletrônico, validação e chamadas HTTP no hook customizado `useLeadEnrichment.ts`. O arquivo `App.tsx` serve unicamente como orquestrador visual.
* **Design System e Responsividade Premium**: Utilização de variáveis de CSS centralizadas e inclusão de media queries focadas em smartphones para evitar quebras abruptas de palavras no cabeçalho em telas estreitas, promovendo uma navegação fluida em qualquer tamanho de tela.

### B. Backend
* **Validação de Dados (DTOs com Class-Validator)**: Utilização da classe `LeadInputDto` decorada com validadores como `@IsCNPJ` e `@IsEmail`. Requisições inválidas são imediatamente bloqueadas com **400 Bad Request** na rota, blindando as camadas internas de dados inconsistentes.
* **Portas e Adaptadores (Gateway Integration Pattern)**: Criação da classe `BrasilApiGateway` para isolar todas as requisições HTTP via Axios e tratamentos de rede. O `LeadsService` não conhece URLs de terceiros, consumindo apenas o Gateway. Isso permite mudar o provedor de consulta a qualquer momento alterando um único arquivo.
* **Swagger Limpo**: Esconder endpoints de infraestrutura e health checks usando `@ApiExcludeController()`, gerando uma documentação Swagger focada nas rotas de qualificação.

---

## 🤖 5. Colaboração com Inteligência Artificial

Esta solução foi desenvolvida em modelo de **Pair Programming com a IA Antigravity** e especificações detalhadas sobre as regras de negócio e de interface. O assistente contribuiu ativamente no refinamento arquitetural da plataforma, como:
1. Refatoração e modularização completa do frontend para o padrão de Monorepo Workspaces do npm.
2. Desenvolvimento do decorador declarativo customizado `@IsCNPJ` para checagem matemática do dígito verificador.
3. Solução e conformidade de dependências TypeScript sob as flags estritas de compilação como `verbatimModuleSyntax` e `noUnusedLocals`.

---

## ⏱️ 6. Tempo de Execução e Cronograma

O projeto foi inteiramente estruturado, desenvolvido, refatorado e validado em aproximadamente **14 horas líquidas**.

---

## 🔮 7. Se tivesse mais tempo, o que teria feito?

Se tivesse mais tempo para evoluir a aplicação, as prioridades seriam:
1. **Camada de Caching (Redis)** no Backend: Cachear os retornos da Receita Federal por 24 horas para evitar limites de requisições excedidos (Erro 429) em consultas repetitivas de CNPJ.
2. **Rate Limiter (NestJS Throttler)**: Proteger as rotas públicas de backend contra abusos ou scripts raspadores.
3. **Testes Unitários e e2e**: Implementação de testes de cobertura de serviços no backend com Jest e Supertest, e testes de interface no frontend usando Vitest e React Testing Library.
4. **Melhorias de Responsividade**: Refinamentos avançados no layout em dispositivos celulares muito estreitos e tablets.
5. **Autenticação e Autorização**: Implementar um sistema de autenticação e autorização para proteger a aplicação.
6. **Deploy em ambientes de homologação e produção**: Fazer o deploy da aplicação nos ambientes de produção e homologação para que possa ser acessada por outros usuários.

