# 🏢 CNPJ & Leads Intel - Frontend Portal (Monorepo Workspaces)

Este é o portal frontend da plataforma **CNPJ & Leads Intel**, projetado para prover uma interface de enriquecimento de leads e qualificação corporativa.

O projeto foi totalmente refatorado para utilizar uma **arquitetura de monorepo baseada em npm workspaces**, seguindo padrões corporativos de desenvolvimento moderno. Isso permite o desacoplamento de tipos, chamadas de rede (serviços) e componentes de interface, facilitando o teste e a reutilização.

---

## 📂 1. Estrutura de Workspaces do Monorepo

O projeto está dividido em pacotes independentes sob o escopo de workspaces do `npm`:

```markdown
leads-frontend/ (Raiz do portal)
├── package.json                   # Gerenciador de Workspaces e scripts globais
├── apps/
│   └── leads-web/                 # Aplicação Vite + React principal (Consumidora)
│       ├── package.json
│       ├── src/
│       │   ├── App.tsx            # Orquestrador visual principal
│       │   ├── main.tsx           # Ponto de entrada SPA
│       │   ├── index.css          # Design system e folhas globais de estilos
│       │   └── hooks/
│       │       └── useLeadEnrichment.ts # Hook de controle de estado e regras de negócio
└── packages/
    ├── interface/                 # Tipos e Contratos TypeScript puros (Sem React)
    │   ├── package.json
    │   └── src/index.ts           # Modelos de dados: LeadInput, EnrichedLead, CnpjData
    ├── api/                       # Chamadas de rede e serviços HTTP
    │   ├── package.json
    │   └── src/index.ts           # Centralização do LeadsService e instância Axios
    └── ui/                        # Biblioteca de componentes visuais puros
        ├── package.json
        └── src/                   # Componentes atômicos de visualização
            ├── index.ts
            └── components/
                ├── forms/         # SearchForm
                ├── lead-details/  # CompanyInfo, ContactAndIntelligence, GeographicInfo, etc.
                └── ui/            # ScoreCircle
```

---

## 🚀 2. Instruções de Instalação e Execução

Certifique-se de ter o [Node.js](https://nodejs.org/) (v18 ou superior) instalado em sua máquina.

### Passo 1: Instalação Unificada
A partir do diretório raiz `leads-frontend/`, instale todas as dependências do monorepo de uma única vez. O `npm` resolverá a árvore de dependências e criará automaticamente os symlinks para os pacotes locais:
```bash
npm install
```

### Passo 2: Variáveis de Ambiente
No diretório `apps/leads-web/`, crie o arquivo de variáveis de ambiente baseando-se no arquivo `.env-example` do projeto:
```bash
cp apps/leads-web/.env-example apps/leads-web/.env
```
*(Certifique-se de que a variável `VITE_API_BASE_URL` aponta para o backend local `http://localhost:3001/api`).*

### Passo 3: Executar em Modo de Desenvolvimento
Inicie o portal com suporte a Hot Module Replacement (HMR) diretamente da pasta raiz:
```bash
npm run dev
```
O servidor do Vite será carregado e a aplicação estará acessível em: `http://localhost:5173/`

### Passo 4: Compilar para Produção (Build)
Para verificar a tipagem rigorosa e compilar a aplicação inteira para produção:
```bash
npm run build
```
O bundle de produção otimizado e minificado será gerado no diretório `apps/leads-web/dist/`.

---

## 🧠 3. Decisões de Projeto e Justificativas

1. **Separação em Módulos (Workspaces npm)**:
   - **Justificativa**: Em grandes projetos, acoplar chamadas de rede e modelos de dados diretamente com a renderização de componentes de interface gera gargalos de manutenção e dificulta testes de unidade. Dividir a aplicação em `@leads/interface`, `@leads/api` e `@leads/ui` garante baixo acoplamento e alta coesão, permitindo que a camada de UI seja testada de forma totalmente isolada.

2. **Criação do Custom Hook `useLeadEnrichment`**:
   - **Justificativa**: Isolamento de todos os estados do formulário, lógica de validação de máscara de CNPJ, fallback dinâmico de e-mails corporativos e chamadas HTTP no hook customizado `useLeadEnrichment.ts`. O componente visual `App.tsx` serve unicamente para orquestrar e dispor os painéis visuais obtidos de `@leads/ui`.

---

## 🤖 4. Colaboração com Inteligência Artificial

Esta solução foi desenvolvida em modelo de **Pair Programming com a IA Antigravity** a partir de especificações detalhadas sobre as regras de negócio e de interface. A colaboração auxiliou nas seguintes frentes:
* **Refatoração de Monorepo com npm Workspaces**: Estruturação dos pacotes compartilhados locais para conformidade total de dependências locais sem necessidade de pacotes externos ou pipelines complexos.
