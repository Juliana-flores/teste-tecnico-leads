import { TrendingUp, CheckCircle2 } from 'lucide-react';
import type { EnrichedLead } from '@leads/interface';
import ScoreCircle from '../ui/ScoreCircle';

interface ScoreCardProps {
  lead: EnrichedLead;
}

export function ScoreCard({ lead }: ScoreCardProps) {
  const getLevelColor = () => {
    if (lead.priority.level === 'Alta') return 'var(--danger)';
    if (lead.priority.level === 'Média') return 'var(--primary)';
    return 'var(--text-secondary)';
  };

  return (
    <div className="glass-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: '20px', fontWeight: 800 }}>Lead Enriquecido com Sucesso</h2>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '4px' }}>
            Resultados consolidados em tempo real baseados nas regras de conversão.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ textAlign: 'right' }}>
            <span className="stat-label">Score de Prioridade</span>
            <div style={{
              fontFamily: 'var(--font-display)',
              fontSize: '18px',
              fontWeight: 700,
              color: getLevelColor()
            }}>
              Prioridade {lead.priority.level}
            </div>
          </div>

          <ScoreCircle score={lead.priority.score} level={lead.priority.level} />
        </div>
      </div>

      {/* Priority Factors Explanation */}
      <div style={{ borderTop: '1px solid var(--border-color)', marginTop: '20px', paddingTop: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '10px' }}>
          <TrendingUp size={16} style={{ color: 'var(--accent)' }} />
          Fatores de Priorização e Qualificação
        </div>
        <div className="factor-list">
          {lead.priority.factors.map((factor, idx) => (
            <div key={idx} className="factor-item">
              <CheckCircle2
                size={14}
                className="factor-icon"
                style={{ color: factor.includes('-') ? 'var(--danger)' : 'var(--success)' }}
              />
              <span>{factor}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ScoreCard;
