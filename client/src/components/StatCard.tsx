export type StatTone = 'neutral' | 'amber' | 'blue' | 'green' | 'red';

interface StatCardProps {
  label: string;
  value: number;
  tone?: StatTone;
  loading?: boolean;
  active?: boolean;
  onClick?: () => void;
}

export function StatCard({
  label,
  value,
  tone = 'neutral',
  loading = false,
  active = false,
  onClick,
}: StatCardProps) {
  const className = [
    'stat-card',
    `stat-card--${tone}`,
    active ? 'stat-card--active' : '',
    onClick ? 'stat-card--interactive' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      <span className="stat-card__label">{label}</span>
      {loading ? (
        <span className="stat-card__skeleton" aria-label="Loading" />
      ) : (
        <span className="stat-card__value">{value}</span>
      )}
    </>
  );

  if (onClick) {
    return (
      <button
        type="button"
        className={className}
        onClick={onClick}
        aria-pressed={active}
      >
        {content}
      </button>
    );
  }

  return <div className={className}>{content}</div>;
}

