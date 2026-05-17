import { Users, Sparkles, HelpCircle } from 'lucide-react';
import type { EnrichedLead } from '@leads/interface';

interface QsaListProps {
  lead: EnrichedLead;
}

export function QsaList({ lead }: QsaListProps) {
  return (
    <div className="glass-card">
      <h3 style={{ fontSize: '16px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px', marginBottom: '12px' }}>
        <Users size={16} style={{ color: 'var(--accent)' }} />
        Quadro de Sócios e Administradores (QSA)
      </h3>

      {lead.qsa && lead.qsa.length > 0 ? (
        <div>
          <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '12px' }}>
            Comparação automática com os sócios societários oficiais registrados na Receita Federal do Brasil.
          </p>

          <div className="qsa-list">
            {lead.qsa.map((partner, idx) => {
              // Direct or overlap fuzzy name comparison
              const isMatch = lead.detectedRole.isPartner &&
                (lead.detectedRole.matchDetails?.includes(partner.nome_socio) ||
                  partner.nome_socio.toLowerCase().includes(lead.name.split(' ')[0].toLowerCase()));

              return (
                <div key={idx} className={`qsa-item ${isMatch ? 'matched-lead' : ''}`}>
                  <div className="partner-info">
                    <span className="partner-name">{partner.nome_socio}</span>
                    <span className="partner-role">{partner.qualificacao_socio || 'Sócio'}</span>
                  </div>

                  {isMatch ? (
                    <span className="badge badge-success" style={{ fontSize: '10px' }}>
                      <Sparkles size={11} style={{ marginRight: '3px' }} />
                      Lead Identificado!
                    </span>
                  ) : (
                    <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 500 }}>
                      Sócio registrado
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '16px 0' }}>
          <HelpCircle size={32} style={{ color: 'var(--text-muted)', marginBottom: '8px' }} />
          <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
            Esta empresa não possui sócios registrados individualmente (Comum para MEI ou Empresários Individuais).
          </p>
        </div>
      )}
    </div>
  );
}

export default QsaList;
