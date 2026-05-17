
interface ScoreCircleProps {
  score: number;
  level: 'Alta' | 'Média' | 'Baixa';
}

export function ScoreCircle({ score, level }: ScoreCircleProps) {
  // SVG Circumference for radius 40: 2 * PI * 40 ≈ 251.2
  const circumference = 251.2;
  const strokeDashoffset = circumference - (circumference * score) / 100;

  const getProgressColor = () => {
    if (level === 'Alta') return 'var(--danger)';
    if (level === 'Média') return 'var(--primary)';
    return 'var(--accent)';
  };

  return (
    <div className="score-circle">
      <svg width="100" height="100">
        <circle className="bg" cx="50" cy="50" r="40" />
        <circle
          className="progress"
          cx="50"
          cy="50"
          r="40"
          stroke={getProgressColor()}
          strokeDashoffset={strokeDashoffset}
        />
      </svg>
      <div className="score-value">
        {score}
        <span style={{ fontSize: '11px', display: 'block', color: 'var(--text-muted)', fontWeight: 500 }}>
          pontos
        </span>
      </div>
    </div>
  );
}

export default ScoreCircle;
