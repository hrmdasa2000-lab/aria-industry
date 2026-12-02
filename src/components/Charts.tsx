import React from 'react';

interface TrendPoint {
  label: string;
  value: number;
}

export const TrendLineChart: React.FC<{ data: TrendPoint[]; accent?: string }> = ({
  data,
  accent = '#2563eb',
}) => {
  const width = 560;
  const height = 210;
  const padX = 36;
  const padY = 24;
  const maxVal = Math.max(...data.map((d) => d.value), 10);
  const innerW = width - padX * 2;
  const innerH = height - padY * 2;

  const coords = data.map((d, idx) => {
    const x = padX + (data.length === 1 ? innerW / 2 : (idx / (data.length - 1)) * innerW);
    const y = padY + innerH - (d.value / maxVal) * innerH;
    return { ...d, x, y };
  });

  const linePath = coords.map((c, idx) => `${idx === 0 ? 'M' : 'L'} ${c.x} ${c.y}`).join(' ');
  const areaPath = `${linePath} L ${coords[coords.length - 1].x} ${height - padY} L ${coords[0].x} ${height - padY} Z`;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
      <defs>
        <linearGradient id="ariaChartArea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={accent} stopOpacity="0.32" />
          <stop offset="100%" stopColor={accent} stopOpacity="0.02" />
        </linearGradient>
      </defs>

      {[0.25, 0.5, 0.75, 1].map((ratio) => {
        const y = padY + innerH * (1 - ratio);
        return (
          <line
            key={ratio}
            x1={padX}
            y1={y}
            x2={width - padX}
            y2={y}
            stroke="currentColor"
            strokeOpacity="0.08"
            strokeDasharray="4 4"
          />
        );
      })}

      <path d={areaPath} fill="url(#ariaChartArea)" />
      <path d={linePath} fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

      {coords.map((c) => (
        <g key={c.label}>
          <circle cx={c.x} cy={c.y} r="5" fill="var(--bg-surface)" stroke={accent} strokeWidth="2.5" />
          <text
            x={c.x}
            y={height - 6}
            textAnchor="middle"
            fontSize="11"
            fill="var(--text-muted)"
            fontWeight="600"
          >
            {c.label}
          </text>
          <text
            x={c.x}
            y={c.y - 10}
            textAnchor="middle"
            fontSize="10"
            fill="var(--text-secondary)"
            fontWeight="700"
          >
            {c.value.toLocaleString()}
          </text>
        </g>
      ))}
    </svg>
  );
};

interface BarItem {
  label: string;
  value: number;
  color: string;
}

export const HorizontalBarList: React.FC<{ items: BarItem[]; unit?: string }> = ({ items, unit = '' }) => {
  const max = Math.max(...items.map((i) => i.value), 1);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.78rem' }}>
      {items.map((item) => {
        const pct = Math.max(4, Math.round((item.value / max) * 100));
        return (
          <div key={item.label}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '0.84rem',
                marginBottom: '0.28rem',
                fontWeight: 600,
              }}
            >
              <span>{item.label}</span>
              <span style={{ color: 'var(--text-muted)' }}>
                {item.value.toLocaleString()} {unit}
              </span>
            </div>
            <div
              style={{
                height: '8px',
                borderRadius: '999px',
                background: 'var(--bg-elevated)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${pct}%`,
                  height: '100%',
                  borderRadius: '999px',
                  background: item.color,
                  transition: 'width 0.4s ease',
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};

export const DonutChart: React.FC<{ items: BarItem[] }> = ({ items }) => {
  const total = items.reduce((sum, i) => sum + i.value, 0) || 1;
  const r = 56;
  const circ = 2 * Math.PI * r;
  let offset = 0;

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1.5rem' }}>
      <svg width="150" height="150" viewBox="0 0 150 150" style={{ flexShrink: 0 }}>
        <g transform="rotate(-90 75 75)">
          {items.map((item) => {
            const seg = (item.value / total) * circ;
            const el = (
              <circle
                key={item.label}
                cx="75"
                cy="75"
                r={r}
                fill="none"
                stroke={item.color}
                strokeWidth="22"
                strokeDasharray={`${seg} ${circ - seg}`}
                strokeDashoffset={-offset}
              />
            );
            offset += seg;
            return el;
          })}
        </g>
        <text x="75" y="72" textAnchor="middle" fontSize="18" fontWeight="800" fill="var(--text-primary)">
          {total.toLocaleString()}
        </text>
        <text x="75" y="90" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--text-muted)">
          Total
        </text>
      </svg>

      <div style={{ display: 'grid', gap: '0.5rem', flex: 1, minWidth: '170px' }}>
        {items.map((item) => (
          <div
            key={item.label}
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.84rem' }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
              <span
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  background: item.color,
                  display: 'inline-block',
                }}
              />
              {item.label}
            </span>
            <strong>{Math.round((item.value / total) * 100)}%</strong>
          </div>
        ))}
      </div>
    </div>
  );
};
