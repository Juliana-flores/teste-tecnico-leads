import { IsNotEmpty, IsOptional, IsEmail, IsString } from 'class-validator';

import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsCNPJ } from 'cpf-cnpj-validator/class-validator';

export class LeadInput {
  @ApiPropertyOptional({
    description: 'Nome do lead a ser consultado (Opcional, será auto-preenchido via QSA se omitido)',
    example: 'João da Silva'
  })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiPropertyOptional({
    description: 'E-mail de contato do lead (Opcional, será auto-preenchido via Receita Federal se omitido)',
    example: 'contato@empresa.com.br'
  })
  @IsOptional()
  @IsEmail({}, { message: 'E-mail informado é inválido.' })
  email?: string;

  @ApiPropertyOptional({
    description: 'Telefone de contato do lead (Opcional, será auto-preenchido via Receita Federal se omitido)',
    example: '(11) 99999-9999'
  })
  @IsOptional()
  @IsString()
  phone?: string;

  @ApiProperty({
    description: 'CNPJ de 14 dígitos da empresa a ser enriquecida (Obrigatório)',
    example: '06990590000123'
  })
  @IsNotEmpty({ message: 'O campo CNPJ é obrigatório.' })
  @IsCNPJ({ message: 'CNPJ inválido. Por favor, verifique a digitação.' })
  cnpj!: string;
}

export interface QSAMember {
  identificador_de_socio: number;
  nome_socio: string;
  cnpj_cpf_do_socio: string;
  codigo_qualificacao_socio: number;
  qualificacao_socio: string;
  data_entrada_sociedade: string;
  codigo_pais?: number;
  nome_pais?: string;
  cpf_representante_legal?: string;
  nome_representante_legal?: string;
  codigo_qualificacao_representante_legal?: number;
  qualificacao_representante_legal?: string;
}

export interface SecondaryCNAE {
  codigo: number;
  descricao: string;
}

export interface CNPJResponse {
  cnpj: string;
  identificador_matriz_filial: number;
  descricao_matriz_filial: string;
  razao_social: string;
  nome_fantasia: string;
  situacao_cadastral: number;
  descricao_situacao_cadastral: string;
  data_situacao_cadastral: string;
  codigo_natureza_juridica: number;
  data_inicio_atividade: string;
  cnae_fiscal: number;
  cnae_fiscal_descricao: string;
  descricao_tipo_de_logradouro: string;
  logradouro: string;
  numero: string;
  complemento: string;
  bairro: string;
  cep: string;
  uf: string;
  codigo_municipio: number;
  municipio: string;
  ddd_telefone_1: string;
  ddd_telefone_2?: string;
  ddd_fax?: string;
  email?: string;
  qualificacao_do_responsavel: number;
  capital_social: number;
  porte: number;
  descricao_porte: string;
  opcao_pelo_simples: boolean;
  data_opcao_pelo_simples?: string;
  data_exclusao_do_simples?: string;
  opcao_pelo_mei: boolean;
  data_opcao_pelo_mei?: string;
  data_exclusao_do_mei?: string;
  qsa: QSAMember[];
  cnaes_secundarios?: SecondaryCNAE[];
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
