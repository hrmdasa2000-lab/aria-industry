import React from 'react';
import {
  Activity,
  ArrowUpRight,
  Bell,
  Bot,
  FileText,
  MessageSquare,
  Sparkles,
  Users,
} from 'lucide-react';
import { HorizontalBarList, TrendLineChart } from '../components/Charts';
import { useApp } from '../context/AppContext';
import {
  DEPARTMENT_ASSISTANTS,
  DEPARTMENT_ACTIVITY_STATS,
  MONTHLY_USAGE_SERIES,
  RECENT_ACTIVITIES,
} from '../data/demoData';

export const DashboardPage: React.FC = () => {
  const {
    lang,
    t,
    currentUser,
    employees,
    documents,
    conversations,
    notifications,
    navigate,
    setActiveConvId,
    setPreviewDocId,
    startAssistantWithPrompt,
  } = useApp();

  if (!currentUser) return null;

  const isAdmin = currentUser.role === 'admin';
  const isManager = currentUser.role === 'manager';

  const title = isAdmin
    ? t.dashboard.titleAdmin
    : isManager
      ? t.dashboard.titleManager
      : t.dashboard.titleEmployee;
  const subtitle = isAdmin
    ? t.dashboard.subtitleAdmin
    : isManager
      ? t.dashboard.subtitleManager
      : t.dashboard.subtitleEmployee;

  const activeUsersCount = employees.filter((e) => e.status === 'active').length + 115; // represents ~130 active out of ~150 total
  const deptEmployees = employees.filter((e) => e.department === currentUser.department);
  const accessibleDocs = documents.filter(
    (d) =>
      d.accessLevel === 'all' ||
      (d.accessLevel === 'manager' && (isAdmin || isManager)) ||
      (d.accessLevel === 'admin' && isAdmin)
  );

  const kpis = isAdmin
    ? [
        { label: t.dashboard.kpiEmployees, value: '150', badge: '8 Depts', color: 'var(--blue)', icon: <Users size={20} /> },
        { label: t.dashboard.kpiActiveUsers, value: String(activeUsersCount), badge: '87%', color: 'var(--cyan)', icon: <Activity size={20} /> },
        { label: t.dashboard.kpiRequests, value: '32,450', badge: '+18%', color: 'var(--violet)', icon: <Bot size={20} /> },
        { label: t.dashboard.kpiMonthly, value: '6,640', badge: 'Nov', color: 'var(--emerald)', icon: <Sparkles size={20} /> },
      ]
    : isManager
      ? [
          { label: t.dashboard.kpiDeptTeam, value: String(deptEmployees.length + 19), badge: t.departments[currentUser.department], color: 'var(--violet)', icon: <Users size={20} /> },
          { label: t.dashboard.kpiDeptRequests, value: '1,240', badge: '+22%', color: 'var(--blue)', icon: <Bot size={20} /> },
          { label: t.dashboard.kpiDeptDocs, value: String(accessibleDocs.length), badge: t.nav.documents, color: 'var(--teal)', icon: <FileText size={20} /> },
          { label: t.dashboard.kpiMonthly, value: '3,100', badge: 'Demo Credits', color: 'var(--orange)', icon: <Sparkles size={20} /> },
        ]
      : [
          { label: t.dashboard.kpiMyRequests, value: '194', badge: t.departments[currentUser.department], color: 'var(--teal)', icon: <Bot size={20} /> },
          { label: t.dashboard.kpiMyDocs, value: String(accessibleDocs.length), badge: t.documents.access.all, color: 'var(--blue)', icon: <FileText size={20} /> },
          { label: t.dashboard.kpiMySaved, value: String(conversations.length), badge: t.nav.assistant, color: 'var(--violet)', icon: <MessageSquare size={20} /> },
          { label: t.dashboard.kpiActiveUsers, value: '6 / 6', badge: t.nav.departments, color: 'var(--emerald)', icon: <Sparkles size={20} /> },
        ];

  const trendData = MONTHLY_USAGE_SERIES.map((pt) => ({
    label: lang === 'fa' ? pt.labelFa : pt.labelEn,
    value: isAdmin ? pt.requests : isManager ? Math.round(pt.requests * 0.22) : Math.round(pt.requests * 0.045),
  }));

  const deptBars = DEPARTMENT_ACTIVITY_STATS.slice(0, isAdmin ? 6 : 4).map((d) => ({
    label: t.departments[d.department],
    value: d.requests,
    color: d.color,
  }));

  return (
    <div style={{ display: 'grid', gap: '1.25rem' }}>
      <div className="page-header" style={{ marginBottom: '0.2rem' }}>
        <div>
          <h1 className="page-title">{title}</h1>
          <p className="page-subtitle">{subtitle}</p>
        </div>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => startAssistantWithPrompt({ department: currentUser.department })}
        >
          <Bot size={17} />
          {t.dashboard.openChat}
        </button>
      </div>

      {/* KPI Row */}
      <div className="grid-4">
        {kpis.map((k) => (
          <div key={k.label} className="card" style={{ padding: '1.15rem 1.25rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.7rem' }}>
              <span
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 10,
                  display: 'grid',
                  placeItems: 'center',
                  background: 'var(--bg-elevated)',
                  color: k.color,
                }}
              >
                {k.icon}
              </span>
              <span className="badge badge-blue">{k.badge}</span>
            </div>
            <div style={{ fontSize: '1.65rem', fontWeight: 800, lineHeight: 1.15 }}>{k.value}</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>{k.label}</div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid-asym">
        <div className="card" style={{ padding: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.9rem' }}>
            <h2 style={{ fontSize: '1rem', fontWeight: 700 }}>{t.dashboard.usageTrendTitle}</h2>
            <span className="badge badge-demo">{t.brand.demoMode}</span>
          </div>
          <TrendLineChart data={trendData} accent="#2563eb" />
        </div>

        <div className="card" style={{ padding: '1.25rem' }}>
          <h2 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1rem' }}>{t.dashboard.deptActivityTitle}</h2>
          <HorizontalBarList items={deptBars} unit={t.dashboard.requestsLabel} />
        </div>
      </div>

      {/* Popular Assistants & Recent Conversations */}
      <div className="grid-2">
        <div className="card" style={{ padding: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.95rem' }}>
            <h2 style={{ fontSize: '1rem', fontWeight: 700 }}>{t.dashboard.popularAssistantsTitle}</h2>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => navigate('departments')}>
              {t.nav.departments}
              <ArrowUpRight size={14} />
            </button>
          </div>
          <div style={{ display: 'grid', gap: '0.65rem' }}>
            {DEPARTMENT_ASSISTANTS.slice(0, 4).map((ast) => (
              <button
                key={ast.id}
                type="button"
                className="card card-interactive"
                style={{
                  padding: '0.78rem 0.95rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.8rem',
                  textAlign: 'start',
                }}
                onClick={() => startAssistantWithPrompt({ assistantId: ast.id, department: ast.department })}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <span
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: 10,
                      background: `${ast.accent}20`,
                      color: ast.accent,
                      display: 'grid',
                      placeItems: 'center',
                      fontWeight: 800,
                      flexShrink: 0,
                    }}
                  >
                    <Bot size={18} />
                  </span>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{ast.name[lang]}</div>
                    <div style={{ fontSize: '0.77rem', color: 'var(--text-muted)' }}>{ast.shortRole[lang]}</div>
                  </div>
                </div>
                <span className="badge badge-cyan">{t.dashboard.openChat}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="card" style={{ padding: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.95rem' }}>
            <h2 style={{ fontSize: '1rem', fontWeight: 700 }}>{t.dashboard.recentConversationsTitle}</h2>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => navigate('assistant')}>
              {t.nav.assistant}
              <ArrowUpRight size={14} />
            </button>
          </div>
          <div style={{ display: 'grid', gap: '0.65rem' }}>
            {conversations.slice(0, 4).map((conv) => (
              <button
                key={conv.id}
                type="button"
                className="card card-interactive"
                style={{
                  padding: '0.78rem 0.95rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.8rem',
                  textAlign: 'start',
                }}
                onClick={() => {
                  setActiveConvId(conv.id);
                  navigate('assistant');
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: '0.88rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {conv.title[lang]}
                  </div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                    {t.departments[conv.department]} · {conv.messages.length} msgs
                  </div>
                </div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', flexShrink: 0 }}>{conv.updatedAt}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activities & Notifications */}
      <div className="grid-2">
        <div className="card" style={{ padding: '1.25rem' }}>
          <h2 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.9rem' }}>{t.dashboard.recentActivitiesTitle}</h2>
          <div style={{ display: 'grid', gap: '0.75rem' }}>
            {RECENT_ACTIVITIES.map((act) => (
              <div
                key={act.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                  paddingBottom: '0.7rem',
                  borderBottom: '1px solid var(--border-subtle)',
                  fontSize: '0.85rem',
                }}
              >
                <span>{lang === 'fa' ? act.fa : act.en}</span>
                <span style={{ color: 'var(--text-muted)', whiteSpace: 'nowrap', fontSize: '0.76rem' }}>
                  {lang === 'fa' ? act.timeFa : act.timeEn}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="card" style={{ padding: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.9rem' }}>
            <h2 style={{ fontSize: '1rem', fontWeight: 700 }}>{t.dashboard.notificationsTitle}</h2>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => navigate('notifications')}>
              {t.topbar.viewAll}
            </button>
          </div>
          <div style={{ display: 'grid', gap: '0.7rem' }}>
            {notifications.slice(0, 3).map((n) => (
              <button
                key={n.id}
                type="button"
                className="card card-interactive"
                style={{ padding: '0.75rem 0.9rem', textAlign: 'start', display: 'flex', gap: '0.7rem', alignItems: 'flex-start' }}
                onClick={() => {
                  if (n.targetDocId) setPreviewDocId(n.targetDocId);
                  navigate(n.targetRoute);
                }}
              >
                <Bell size={16} color={n.read ? 'var(--text-muted)' : 'var(--coral)'} style={{ marginTop: 3, flexShrink: 0 }} />
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.86rem' }}>{n.title[lang]}</div>
                  <div style={{ fontSize: '0.77rem', color: 'var(--text-muted)' }}>{n.timestamp[lang]}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
