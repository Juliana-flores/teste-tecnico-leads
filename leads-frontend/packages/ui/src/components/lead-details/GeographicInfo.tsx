import { MapPin, Globe } from 'lucide-react';
import type { EnrichedLead } from '@leads/interface';


interface GeographicInfoProps {
  lead: EnrichedLead;
}

export function GeographicInfo({ lead }: GeographicInfoProps) {
  const getCepDisplay = (cepStr: string) => {
    return cepStr.replace(/^(\d{5})(\d{3})$/, '$1-$2');
  };

  return (
    <div className="glass-card">
      <h3 style={{ fontSize: '16px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px', marginBottom: '16px' }}>
        <MapPin size={16} style={{ color: 'var(--danger)' }} />
        Distribuição Geográfica
      </h3>

      <div className="info-grid">
        <div className="info-item">
          <span className="info-label">Endereço Principal</span>
          <div className="info-value">
            {lead.endereco.logradouro}, {lead.endereco.numero}
            {lead.endereco.complemento && ` - ${lead.endereco.complemento}`}
          </div>
        </div>

        <div className="info-item">
          <span className="info-label">Bairro e CEP</span>
          <div className="info-value">
            {lead.endereco.bairro} - CEP: {getCepDisplay(lead.endereco.cep)}
          </div>
        </div>

        <div className="info-item">
          <span className="info-label">Município</span>
          <div className="info-value">
            {lead.endereco.cidade} - {lead.endereco.uf}
          </div>
        </div>

        <div className="info-item" style={{ background: 'var(--danger-glow)', borderColor: 'rgba(var(--danger-rgb), 0.15)' }}>
          <span className="info-label" style={{ color: 'var(--danger)' }}>Região Comercial</span>
          <div className="info-value" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Globe size={14} style={{ color: 'var(--danger)' }} />
            Sudeste - Brasil
          </div>
        </div>
      </div>
    </div>
  );
}

export default GeographicInfo;
