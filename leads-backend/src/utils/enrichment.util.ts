import { CNPJResponse, EnrichedLead, LeadInput } from "src/interfaces/lead.interface";


// Helper to remove non-numeric characters
export function cleanNumberString(str: string): string {
  return str.replace(/\D/g, '');
}

// Strategic Sector classification based on CNAE division (first 2 digits of CNAE code)
export function getSegmentByCNAE(cnaeCode: string | number): string {
  const cnaeStr = cleanNumberString(String(cnaeCode));
  if (cnaeStr.length < 2) return 'Serviços Gerais';

  const division = parseInt(cnaeStr.substring(0, 2), 10);

  // Declarative sector mapping configuration
  const sectorMap = [
    { min: 1, max: 3, label: 'Agropecuária / Agronegócio' },
    { min: 5, max: 39, label: 'Indústria / Manufatura' },
    { min: 41, max: 43, label: 'Construção Civil' },
    { min: 45, max: 47, label: 'Comércio (Atacado / Varejo)' },
    { min: 49, max: 53, label: 'Logística e Transportes' },
    { min: 55, max: 56, label: 'Turismo e Alimentação' },
    { min: 58, max: 63, label: 'Tecnologia, Mídia e Telecomunicações' },
    { min: 64, max: 66, label: 'Financeiro e Seguros' },
    { min: 68, max: 68, label: 'Mercado Imobiliário' },
    { min: 69, max: 82, label: 'Serviços Corporativos e Profissionais' },
    { min: 84, max: 84, label: 'Administração Pública' },
    { min: 85, max: 85, label: 'Educação' },
    { min: 86, max: 88, label: 'Saúde e Bem-estar' },
    { min: 90, max: 99, label: 'Entretenimento, Cultura e Outros Serviços' }
  ];

  const matched = sectorMap.find(s => division >= s.min && division <= s.max);
  return matched ? matched.label : 'Outros Serviços';
}

// Estimate Employee count range using Capital Social and standard Brazilian business size standards
export function estimateEmployeeRange(capitalSocial: number): string {
  const sizeMap = [
    { limit: 10000, label: '1 a 5 funcionários (Microempresa / MEI)' },
    { limit: 100000, label: '6 a 19 funcionários (Microempresa - ME)' },
    { limit: 1000000, label: '20 a 99 funcionários (Pequeno Porte - EPP)' },
    { limit: 10000000, label: '100 a 499 funcionários (Médio Porte)' }
  ];

  const matched = sizeMap.find(s => capitalSocial <= s.limit);
  return matched ? matched.label : 'Mais de 500 funcionários (Grande Corporação)';
}

// Normalize strings for robust matching (lowercase, no accents)
function normalizeText(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, ' ');
}

// Helper to convert ALL CAPS names to Title Case for premium presentation
export function toTitleCase(str: string): string {
  if (!str) return '';
  return str
    .toLowerCase()
    .split(' ')
    .map(word => {
      if (['de', 'da', 'do', 'dos', 'das', 'e'].includes(word)) return word;
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(' ');
}

// Enrich Lead details by merging user inputs with RFB CNPJ details
export function enrichLead(
  input: LeadInput,
  cnpjData: CNPJResponse
): EnrichedLead {
  // 1. Resolve optional input fields from CNPJ data if omitted (Name, Email, Phone)
  let resolvedName = input.name?.trim();
  if (!resolvedName) {
    const defaultName = cnpjData.qsa?.[0]?.nome_socio || cnpjData.nome_fantasia || cnpjData.razao_social || 'Empresa Sem Nome';
    resolvedName = toTitleCase(defaultName);
  }

  let resolvedEmail = input.email?.trim() || cnpjData.email?.toLowerCase();
  if (!resolvedEmail) {
    const cleanDomain = normalizeText(cnpjData.nome_fantasia || cnpjData.razao_social).replace(/[^a-z0-9]/g, '');
    resolvedEmail = `contato@${cleanDomain || 'empresa'}.com.br`;
  }

  const resolvedPhone = input.phone?.trim() || cnpjData.ddd_telefone_1 || '';

  const normLeadName = normalizeText(resolvedName);
  const leadWords = normLeadName.split(' ').filter(w => w.length > 2);

  let detectedRole = 'Contato Externo';
  let isPartner = false;
  let confidence: 'high' | 'medium' | 'low' = 'low';
  let matchDetails = '';

  // Look for partner matches in the QSA
  if (cnpjData.qsa && cnpjData.qsa.length > 0) {
    for (const partner of cnpjData.qsa) {
      const normPartnerName = normalizeText(partner.nome_socio);
      const partnerWords = normPartnerName.split(' ').filter(w => w.length > 2);

      // 1. Direct full match
      if (normLeadName === normPartnerName) {
        detectedRole = partner.qualificacao_socio || 'Sócio';
        isPartner = true;
        confidence = 'high';
        matchDetails = `Nome corresponde perfeitamente ao sócio registrado: "${partner.nome_socio}"`;
        break;
      }

      // 2. High overlap fuzzy match (e.g. first and last name match)
      const matches = leadWords.filter(word => partnerWords.includes(word));
      // If at least 2 significant words match and it includes the first name
      if (matches.length >= 2 && normLeadName.split(' ')[0] === normPartnerName.split(' ')[0]) {
        detectedRole = partner.qualificacao_socio || 'Sócio';
        isPartner = true;
        confidence = 'medium';
        matchDetails = `Nome altamente semelhante ao sócio: "${partner.nome_socio}" (${matches.length} termos idênticos)`;
        break;
      }
    }
  }

  // If not a partner, try to infer role based on email address
  if (!isPartner) {
    const emailPrefix = resolvedEmail.split('@')[0].toLowerCase();

    // Declarative email prefix configuration dictionary
    const roleMappings = [
      {
        prefixes: ['ceo', 'diretoria', 'diretor', 'director', 'founder', 'fundador', 'board'],
        role: 'Executivo / Diretor (Inferred)',
        detail: 'prefixo de e-mail corporativo estratégico'
      },
      {
        prefixes: ['comercial', 'vendas', 'sales', 'negocios'],
        role: 'Contato Comercial',
        detail: 'prefixo de e-mail de vendas'
      },
      {
        prefixes: ['marketing', 'mkt', 'growth'],
        role: 'Contato de Marketing',
        detail: 'prefixo de e-mail de marketing'
      },
      {
        prefixes: ['ti', 'tech', 'suporte', 'dev'],
        role: 'Contato Técnico / TI',
        detail: 'prefixo de e-mail de suporte/tecnologia'
      }
    ];

    const matchedMapping = roleMappings.find(m => m.prefixes.includes(emailPrefix));

    if (matchedMapping) {
      detectedRole = matchedMapping.role;
      confidence = 'medium';
      matchDetails = `Identificado via ${matchedMapping.detail}: "${emailPrefix}@"`;
    } else {
      detectedRole = 'Colaborador';
      confidence = 'low';
      matchDetails = 'Nenhuma correspondência no quadro societário (QSA) ou e-mail. Classificado como contato comercial/colaborador.';
    }
  }

  // Segment and Size
  const segment = getSegmentByCNAE(cnpjData.cnae_fiscal);
  const employeeRange = estimateEmployeeRange(cnpjData.capital_social || 0);

  // Calculate Lead Priority Score (0-100)
  let score = 10; // base score
  const factors: string[] = [];

  // Factor 1: Decision Maker / Partner (+35 pts)
  if (isPartner) {
    score += 35;
    factors.push('Contato é sócio registrado na Receita Federal (+35)');
    if (detectedRole.toLowerCase().includes('administrador') || detectedRole.toLowerCase().includes('diretor')) {
      score += 10;
      factors.push('Cargo possui poderes administrativos diretos (+10)');
    }
  } else if (detectedRole.includes('Executivo')) {
    score += 15;
    factors.push('Prefixo de e-mail sugere cargo de liderança/executivo (+15)');
  }

  // Factor 2: Capital Social / Company Size (max +25 pts)
  const capitalRules = [
    { limit: 10000000, points: 25, label: 'Empresa de porte Corporativo / Capital Social > 10M (+25)' },
    { limit: 1000000, points: 20, label: 'Empresa de Grande porte / Capital Social > 1M (+20)' },
    { limit: 100000, points: 15, label: 'Empresa de Médio porte / Capital Social > 100k (+15)' },
    { limit: 10000, points: 5, label: 'Empresa de Pequeno porte / Capital Social > 10k (+5)' }
  ];
  const matchedCapital = capitalRules.find(r => (cnpjData.capital_social || 0) > r.limit);
  if (matchedCapital) {
    score += matchedCapital.points;
    factors.push(matchedCapital.label);
  }

  // Factor 3: Email presence (+20 pts)
  if (resolvedEmail) {
    score += 20;
    factors.push('E-mail de contato fornecido (+20)');
  }

  // Factor 4: Contact details presence (+10 pts)
  if (cleanNumberString(resolvedPhone).length >= 10) {
    score += 10;
    factors.push('Telefone de contato fornecido e válido (+10)');
  }

  // Factor 5: Company status (+10 pts)
  const isCnpjAtivo = cnpjData.situacao_cadastral === 2;
  score += isCnpjAtivo ? 10 : -20;
  factors.push(
    isCnpjAtivo
      ? 'Situação cadastral da empresa está ATIVA (+10)'
      : 'Empresa inativa ou com restrição cadastral (-20)'
  );

  // Clamp score between 0 and 100
  score = Math.max(0, Math.min(100, score));

  // Determine Level
  let level: 'Alta' | 'Média' | 'Baixa' = 'Baixa';
  if (score >= 70) {
    level = 'Alta';
  } else if (score >= 40) {
    level = 'Média';
  }

  // Format Address
  const endereco = {
    logradouro: cnpjData.logradouro || '',
    numero: cnpjData.numero || '',
    complemento: cnpjData.complemento || '',
    bairro: cnpjData.bairro || '',
    cidade: cnpjData.municipio || '',
    uf: cnpjData.uf || '',
    cep: cnpjData.cep || '',
  };

  // Generate ID
  const id = cleanNumberString(cnpjData.cnpj) + '_' + Date.now();

  return {
    id,
    createdAt: new Date().toISOString(),
    name: resolvedName,
    email: resolvedEmail,
    phone: resolvedPhone,
    cnpj: cleanNumberString(cnpjData.cnpj),
    razaoSocial: cnpjData.razao_social || '',
    nomeFantasia: cnpjData.nome_fantasia || cnpjData.razao_social || '',
    situacaoCadastral: cnpjData.descricao_situacao_cadastral || 'ATIVA',
    dataInicioAtividade: cnpjData.data_inicio_atividade || '',
    capitalSocial: cnpjData.capital_social || 0,
    porte: cnpjData.descricao_porte || 'MICROEMPRESA',
    naturezaJuridica: cnpjData.descricao_porte || 'Sociedade Empresária Limitada',
    endereco,
    cnaeCodigo: String(cnpjData.cnae_fiscal),
    cnaeDescricao: cnpjData.cnae_fiscal_descricao || '',
    segment,
    employeeRange,
    detectedRole: {
      roleName: detectedRole,
      isPartner,
      confidence,
      matchDetails,
    },
    priority: {
      score,
      level,
      factors,
    },
    qsa: cnpjData.qsa || [],
  };
}
