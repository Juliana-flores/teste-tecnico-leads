import {
  User,
  Mail,
  Phone,
  Calendar,
  Sparkles,
  Layers,
  Users,
  Briefcase
} from 'lucide-react';
import type { EnrichedLead } from '@leads/interface';

interface ContactAndIntelligenceProps {
  lead: EnrichedLead;
}

export function ContactAndIntelligence({ lead }: ContactAndIntelligenceProps) {
  // Helper to format Phone: (00) 00000-0000 or (00) 0000-0000
  const formatPhoneDisplay = (phoneStr: string) => {
    const cleaned = phoneStr.replace(/\D/g, '');
    return cleaned.replace(/^(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3')
                 .replace(/^(\d{2})(\d{4})(\d{4})$/, '($1) $2-$3');
  };

  const isPersonalEmail = () => {
    const emailLower = lead.email.toLowerCase();
    return emailLower.includes('gmail.com') ||
           emailLower.includes('hotmail.com') ||
           emailLower.includes('outlook.com') ||
           emailLower.includes('yahoo.com');
  };

  const enrichedDate = new Date(lead.createdAt);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '24px', alignItems: 'stretch' }}>
      
      {/* 1. CONTACT CHANNELS CARD */}
      <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px' }}>
          <User size={16} style={{ color: 'var(--primary)' }} />
          Canais de Contato
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div>
            <span className="info-label">E-mail de Contato</span>
            <div className="info-value" style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px' }}>
              <Mail size={14} style={{ color: 'var(--text-muted)' }} />
              {lead.email}
            </div>
          </div>

          <div>
            <span className="info-label">Telefone Direto</span>
            <div className="info-value" style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px' }}>
              <Phone size={14} style={{ color: 'var(--text-muted)' }} />
              {formatPhoneDisplay(lead.phone)}
            </div>
          </div>

          <div>
            <span className="info-label">Tipo de Domínio</span>
            <div>
              {isPersonalEmail() ? (
                <span className="badge badge-warning" style={{ fontSize: '10px' }}>
                  E-mail Pessoal / Gratuito
                </span>
              ) : (
                <span className="badge badge-success" style={{ fontSize: '10px' }}>
                  Domínio Corporativo Verificado
                </span>
              )}
            </div>
          </div>

          <div>
            <span className="info-label">Sincronização</span>
            <div style={{ fontSize: '12px', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Calendar size={13} />
              Enriquecido em {enrichedDate.toLocaleDateString('pt-BR')} às {enrichedDate.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
            </div>
          </div>
        </div>
      </div>

      {/* 2. STRATEGIC INTELLIGENCE CARD */}
      <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px' }}>
          <Sparkles size={16} style={{ color: 'var(--accent)' }} />
          Inteligência do Lead
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div>
            <span className="info-label">Segmento Estratégico</span>
            <div>
              <span className="badge badge-accent" style={{ fontSize: '13px', padding: '4px 10px', textTransform: 'none' }}>
                <Layers size={13} style={{ marginRight: '4px' }} />
                {lead.segment}
              </span>
            </div>
          </div>

          <div>
            <span className="info-label">Faixa Estimada de Funcionários</span>
            <div>
              <span className="badge badge-primary" style={{ fontSize: '13px', padding: '4px 10px', textTransform: 'none' }}>
                <Users size={13} style={{ marginRight: '4px' }} />
                {lead.employeeRange}
              </span>
            </div>
          </div>

          <div>
            <span className="info-label">Identificação de Cargo</span>
            <div style={{ background: 'rgba(var(--black-rgb), 0.02)', padding: '10px', borderRadius: '6px', border: '1px solid var(--border-color)', marginTop: '4px' }}>
              <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                <Briefcase size={13} style={{ color: 'var(--primary)' }} />
                {lead.detectedRole.roleName}
              </div>
              <p style={{ fontSize: '11px', color: 'var(--text-muted)', lineHeight: 1.4 }}>
                {lead.detectedRole.matchDetails}
              </p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}

export default ContactAndIntelligence;
