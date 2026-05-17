import { motion } from 'framer-motion';
import { Building2 } from 'lucide-react';
import ScoreCard from './ScoreCard';
import ContactAndIntelligence from './ContactAndIntelligence';
import CompanyInfo from './CompanyInfo';
import QsaList from './QsaList';
import GeographicInfo from './GeographicInfo';
import type { EnrichedLead } from '@leads/interface';

interface LeadDetailsContainerProps {
  lead: EnrichedLead | null;
  isLoading: boolean;
}

export function LeadDetailsContainer({ lead, isLoading }: LeadDetailsContainerProps) {

  // 1. LOADING SHIMMER STATE
  if (isLoading) {
    return (
      <motion.div
        key="loading"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="glass-card"
        style={{ padding: '60px 24px', display: 'flex', flexDirection: 'column', gap: '24px' }}
      >
        {/* Shimmering Skeleton Loader */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', width: '50%' }}>
            <div className="loading-skeleton" style={{ height: '32px', borderRadius: '6px', width: '80%' }}></div>
            <div className="loading-skeleton" style={{ height: '18px', borderRadius: '6px', width: '40%' }}></div>
          </div>
          <div className="loading-skeleton" style={{ width: '80px', height: '80px', borderRadius: '50%' }}></div>
        </div>
        <div className="loading-skeleton" style={{ height: '1px', width: '100%' }}></div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          <div className="loading-skeleton" style={{ height: '140px', borderRadius: '12px' }}></div>
          <div className="loading-skeleton" style={{ height: '140px', borderRadius: '12px' }}></div>
        </div>
        <div className="loading-skeleton" style={{ height: '180px', borderRadius: '12px' }}></div>
      </motion.div>
    );
  }

  // 2. EMPTY / WAIT STATE
  if (!lead) {
    return (
      <motion.div
        key="empty"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="glass-card"
        style={{ textAlign: 'center', padding: '80px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}
      >
        <div style={{
          width: '80px',
          height: '80px',
          borderRadius: '50%',
          background: 'var(--primary-glow)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--primary)',
          marginBottom: '8px'
        }}>
          <Building2 size={40} style={{ filter: 'drop-shadow(0 0 10px rgba(var(--primary-rgb), 0.3))' }} />
        </div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '22px', fontWeight: 700 }}>
          Aguardando Consulta de Leads
        </h2>
        <p style={{ maxWidth: '460px', fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
          Preencha os dados do lead no formulário à esquerda para realizar o enriquecimento de CNAE, estimativa de tamanho, score de prioridade e checagem societária.
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      key={lead.id}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3 }}
      style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}
    >
      {/* A. LEAD BRAND HEADER CARD */}
      <div className={`glass-card ${lead.priority.level === 'Alta' ? 'priority-high' : lead.priority.level === 'Média' ? 'priority-medium' : 'priority-low'}`}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
          <span className="badge badge-primary">{lead.detectedRole.roleName}</span>
          {lead.detectedRole.isPartner && (
            <span className="badge badge-success" style={{ textTransform: 'none' }}>
              Decisor / Sócio no QSA
            </span>
          )}
        </div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 800, marginBottom: '4px' }}>
          {lead.name}
        </h2>
        <p style={{ fontSize: '15px', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Building2 size={16} /> {lead.nomeFantasia || lead.razaoSocial}
        </p>
      </div>

      {/* B. DETAILED METRICS PANEL */}
      <ScoreCard lead={lead} />

      {/* C. CHANNELS AND BUSINESS INSIGHTS */}
      <ContactAndIntelligence lead={lead} />

      {/* D. FEDERAL REGISTRY DATA */}
      <CompanyInfo lead={lead} />

      {/* E. PARTNERSHIP (QSA) TREE */}
      <QsaList lead={lead} />

      {/* F. GEOGRAPHICAL DISPERSION */}
      <GeographicInfo lead={lead} />

    </motion.div>
  );
}

export default LeadDetailsContainer;
