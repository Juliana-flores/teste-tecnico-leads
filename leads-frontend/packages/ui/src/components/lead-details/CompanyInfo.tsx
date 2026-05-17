import { Building2, Calendar, DollarSign } from 'lucide-react';
import type { EnrichedLead } from '@leads/interface';


interface CompanyInfoProps {
  lead: EnrichedLead;
}

export function CompanyInfo({ lead }: CompanyInfoProps) {
  const getCnpjDisplay = (cnpjStr: string) => {
    return cnpjStr.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, '$1.$2.$3/$4-$5');
  };

  const getCnaeDisplay = (cnaeStr: string) => {
    return cnaeStr.replace(/^(\d{4})(\d)(\d{2})$/, '$1-$2/$3');
  };

  const getFormattedDate = (dateStr: string) => {
    return dateStr.split('-').reverse().join('/');
  };

  const getFormattedCurrency = (val: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'decimal', minimumFractionDigits: 2 }).format(val);
  };

  return (
    <div className="glass-card">
      <h3 style={{ fontSize: '16px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px', marginBottom: '16px' }}>
        <Building2 size={16} style={{ color: 'var(--primary)' }} />
        Dados Oficiais da Empresa (Receita Federal)
      </h3>

      <div className="info-grid" style={{ marginBottom: '16px' }}>
        <div className="info-item">
          <span className="info-label">Razão Social</span>
          <div className="info-value">{lead.razaoSocial}</div>
        </div>

        <div className="info-item">
          <span className="info-label">Nome Fantasia</span>
          <div className="info-value">{lead.nomeFantasia || 'NÃO ESTABELECIDO'}</div>
        </div>

        <div className="info-item">
          <span className="info-label">CNPJ</span>
          <div className="info-value">{getCnpjDisplay(lead.cnpj)}</div>
        </div>

        <div className="info-item">
          <span className="info-label">Situação Cadastral</span>
          <div className="info-value" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span className={lead.situacaoCadastral === 'ATIVA' ? 'pulse-dot' : 'pulse-dot inactive'}></span>
            <span>{lead.situacaoCadastral}</span>
          </div>
        </div>

        <div className="info-item">
          <span className="info-label">Data de Abertura</span>
          <div className="info-value">
            <Calendar size={14} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'text-bottom' }} />
            {getFormattedDate(lead.dataInicioAtividade)}
          </div>
        </div>

        <div className="info-item">
          <span className="info-label">Capital Social</span>
          <div className="info-value">
            <DollarSign size={14} style={{ display: 'inline', marginRight: '2px', verticalAlign: 'text-bottom', color: 'var(--success)' }} />
            {getFormattedCurrency(lead.capitalSocial)}
          </div>
        </div>
      </div>

      {/* Primary CNAE */}
      <div style={{
        background: 'var(--primary-glow)',
        padding: '14px 18px',
        borderRadius: 'var(--radius-sm)',
        border: '1px solid rgba(var(--primary-rgb), 0.15)',
        marginBottom: '16px'
      }}>
        <span className="info-label" style={{ color: 'var(--primary)' }}>CNAE Primário</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
          <span className="badge badge-primary" style={{ fontSize: '11px', padding: '2px 8px' }}>
            {getCnaeDisplay(lead.cnaeCodigo)}
          </span>
          <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-main)' }}>
            {lead.cnaeDescricao}
          </span>
        </div>
      </div>
    </div>
  );
}

export default CompanyInfo;
