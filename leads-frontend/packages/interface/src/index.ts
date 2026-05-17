export interface QSAMember {
  identificador_de_socio: number;
  nome_socio: string;
  cnpj_cpf_do_socio: string;
  codigo_qualificacao_socio: number;
  qualificacao_socio: string;
  data_entrada_sociedade: string;
}

export interface LeadInput {
  name?: string;
  email?: string;
  phone?: string;
  cnpj: string;
}

export interface EnrichedLead {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  phone: string;
  cnpj: string;
  razaoSocial: string;
  nomeFantasia: string;
  situacaoCadastral: string;
  dataInicioAtividade: string;
  capitalSocial: number;
  porte: string;
  naturezaJuridica: string;
  endereco: {
    logradouro: string;
    numero: string;
    complemento: string;
    bairro: string;
    cidade: string;
    uf: string;
    cep: string;
  };
  cnaeCodigo: string;
  cnaeDescricao: string;
  segment: string;
  employeeRange: string;
  detectedRole: {
    roleName: string;
    isPartner: boolean;
    confidence: 'high' | 'medium' | 'low';
    matchDetails?: string;
  };
  priority: {
    score: number;
    level: 'Alta' | 'Média' | 'Baixa';
    factors: string[];
  };
  qsa: QSAMember[];
}

export interface CnpjData {
  cnpj: string;
  razao_social: string;
  nome_fantasia?: string;
  uf: string;
  cep: string;
  cidade: string;
  bairro: string;
  logradouro: string;
  numero: string;
  complemento?: string;
  capital_social: number;
  data_inicio_atividade: string;
  situacao_cadastral: string;
  cnae_fiscal: number;
  cnae_fiscal_descricao: string;
  email?: string;
  qsa: {
    nome_socio: string;
    qualificacao_socio: string;
  }[];
}
