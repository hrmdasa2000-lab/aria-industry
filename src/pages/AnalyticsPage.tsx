import React, { useMemo, useState } from 'react';
import { BarChart3, Clock, Coins, Sparkles, Users } from 'lucide-react';
import { DonutChart, HorizontalBarList, TrendLineChart } from '../components/Charts';
import { useApp } from '../context/AppContext';
import { DEPARTMENT_ACTIVITY_STATS, DEPARTMENT_ASSISTANTS, MONTHLY_USAGE_SERIES } from '../data/demoData';
import type { DepartmentId } from '../types';

type DateRangeKey = '7d' | '30d' | '90d' | '1y';

const RANGE_MULTIPLIER: Record<DateRangeKey, number> = {
  '7d': 0.25,
  '30d': 1,
  '90d': 2.8,
  '1y': 10.5,
};

export const AnalyticsPage: React.FC = () => {
  const { lang, t } = useApp();
  const [dateRange, setDateRange] = useState<DateRangeKey>('30d');
  const [deptFilter, setDeptFilter] = useState<'all' | DepartmentId>('all');

  const mult = RANGE_MULTIPLIER[dateRange];

  const scopedDepts = useMemo(
    () =>
      deptFilter === 'all'
        ? DEPARTMENT_ACTIVITY_STATS
        : DEPARTMENT_ACTIVITY_STATS.filter((d) => d.department === deptFilter),
    [deptFilter]
  );

  const totalRequests = Math.round(scopedDepts.reduce((s, d) => s + d.requests, 0) * mult);
  const totalUsers = scopedDepts.reduce((s, d) => s + d.activeUsers, 0);
  const totalCredits = Math.round(scopedDepts.reduce((s, d) => s + d.credits, 0) * mult);
  const creditQuota = deptFilter === 'all' ? Math.round(25000 * mult) : Math.round(4500 * mult);
  const creditPct = Math.min(100, Math.round((totalCredits / Math.max(creditQuota, 1)) * 100));

  const deptShare =
    deptFilter === 'all'
      ? 1
      : (DEPARTMENT_ACTIVITY_STATS.find((d) => d.department === deptFilter)?.requests || 600) / 6640;

  const timeSeries = MONTHLY_USAGE_SERIES.map((pt) => ({
    label: lang === 'fa' ? pt.labelFa : pt.labelEn,
    value: Math.round(pt.requests * deptShare * (dateRange === '7d' ? 0.25 : 1)),
  }));

  const deptBars = scopedDepts.map((d) => ({
    label: t.departments[d.department],
    value: Math.round(d.requests * mult),
    color: d.color,
  }));

  const assistantBars = DEPARTMENT_ASSISTANTS.map((a, idx) => {
    const base = [1180, 960, 890, 740, 620, 590][idx] || 500;
    const match = deptFilter === 'all' || a.department === deptFilter;
    return {
      label: a.name[lang],
      value: match ? Math.round(base * mult) : Math.round(base * 0.12 * mult),
      color: a.accent,
    };
  });

  const distribution = [
    { label: lang === 'fa' ? 'خلاصه‌سازی اسناد' : 'Document Q&A', value: Math.round(totalRequests * 0.36), color: '#2563eb' },
    { label: lang === 'fa' ? 'گزارش‌گیری و تحلیل' : 'Reports & Summaries', value: Math.round(totalRequests * 0.27), color: '#7c3aed' },
    { label: lang === 'fa' ? 'پشتیبانی و خطایابی' : 'IT & Operations', value: Math.round(totalRequests * 0.22), color: '#06b6d4' },
    { label: lang === 'fa' ? 'پیش‌نویس مکاتبات' : 'Drafting & Emails', value: Math.round(totalRequests * 0.15), color: '#10b981' },
  ];

  return (
    <div style={{ display: 'grid', gap: '1.25rem' }}>
      <div className="page-header" style={{ marginBottom: 0 }}>
        <div>
          <h1 className="page-title">{t.analytics.title}</h1>
          <p className="page-subtitle">{t.analytics.subtitle}</p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
          <select className="select" style={{ width: 'auto' }} value={dateRange} onChange={(e) => setDateRange(e.target.value as DateRangeKey)}>
            <option value="7d">{t.analytics.ranges['7d']}</option>
            <option value="30d">{t.analytics.ranges['30d']}</option>
            <option value="90d">{t.analytics.ranges['90d']}</option>
            <option value="1y">{t.analytics.ranges['1y']}</option>
          </select>

          <select className="select" style={{ width: 'auto' }} value={deptFilter} onChange={(e) => setDeptFilter(e.target.value as 'all' | DepartmentId)}>
            <option value="all">{t.analytics.allDepts}</option>
            {DEPARTMENT_ACTIVITY_STATS.map((d) => (
              <option key={d.department} value={d.department}>
                {t.departments[d.department]}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="badge badge-demo" style={{ borderRadius: 10, padding: '0.55rem 0.9rem', justifySelf: 'start' }}>
        <Sparkles size={14} />
        {t.analytics.simBanner}
      </div>

      {/* KPIs */}
      <div className="grid-4">
        <div className="card" style={{ padding: '1.15rem' }}>
          <BarChart3 size={20} color="var(--blue)" />
          <div style={{ fontSize: '1.6rem', fontWeight: 800, marginTop: '0.55rem' }}>{totalRequests.toLocaleString()}</div>
          <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{t.analytics.kpiRequests}</div>
        </div>
        <div className="card" style={{ padding: '1.15rem' }}>
          <Users size={20} color="var(--cyan)" />
          <div style={{ fontSize: '1.6rem', fontWeight: 800, marginTop: '0.55rem' }}>{totalUsers}</div>
          <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{t.analytics.kpiActive}</div>
        </div>
        <div className="card" style={{ padding: '1.15rem' }}>
          <Clock size={20} color="var(--emerald)" />
          <div style={{ fontSize: '1.6rem', fontWeight: 800, marginTop: '0.55rem' }}>4.8 min</div>
          <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{t.analytics.kpiAvgResponse}</div>
        </div>
        <div className="card" style={{ padding: '1.15rem' }}>
          <Coins size={20} color="var(--orange)" />
          <div style={{ fontSize: '1.6rem', fontWeight: 800, marginTop: '0.55rem' }}>{totalCredits.toLocaleString()}</div>
          <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{t.analytics.kpiCredits}</div>
        </div>
      </div>

      {/* Charts Row 1 */}
      <div className="grid-asym">
        <div className="card" style={{ padding: '1.25rem' }}>
          <h2 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.9rem' }}>{t.analytics.overTimeTitle}</h2>
          <TrendLineChart data={timeSeries} accent="#7c3aed" />
        </div>

        <div className="card" style={{ padding: '1.25rem' }}>
          <h2 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.9rem' }}>{t.analytics.distributionTitle}</h2>
          <DonutChart items={distribution} />
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid-2">
        <div className="card" style={{ padding: '1.25rem' }}>
          <h2 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1rem' }}>{t.analytics.deptUsageTitle}</h2>
          <HorizontalBarList items={deptBars} unit={t.dashboard.requestsLabel} />
        </div>

        <div className="card" style={{ padding: '1.25rem' }}>
          <h2 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1rem' }}>{t.analytics.popularTitle}</h2>
          <HorizontalBarList items={assistantBars} unit={t.dashboard.requestsLabel} />
        </div>
      </div>

      {/* Simulated Credit Progress */}
      <div className="card" style={{ padding: '1.25rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.7rem' }}>
          <h2 style={{ fontSize: '1rem', fontWeight: 700 }}>{t.analytics.creditsTitle}</h2>
          <span style={{ fontSize: '0.86rem', fontWeight: 700 }}>
            {totalCredits.toLocaleString()} {t.analytics.creditsUsed} {creditQuota.toLocaleString()} {t.analytics.creditsUnit} ({creditPct}%)
          </span>
        </div>
        <div style={{ height: 12, borderRadius: 999, background: 'var(--bg-elevated)', overflow: 'hidden' }}>
          <div style={{ width: `${creditPct}%`, height: '100%', background: 'var(--grad-brand)', borderRadius: 999, transition: 'width 0.4s ease' }} />
        </div>
      </div>
    </div>
  );
};
