import React, { useMemo, useState } from 'react';
import {
  BarChart3,
  Bell,
  Bot,
  Building2,
  ChevronLeft,
  ChevronRight,
  FileText,
  Globe,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  Search,
  Settings,
  Sparkles,
  Sun,
  UserCog,
  Users,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DEMO_ACCOUNTS, DEPARTMENT_ASSISTANTS } from '../data/demoData';
import type { NavRoute } from '../types';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const {
    lang,
    setLang,
    theme,
    setTheme,
    t,
    currentUser,
    customDisplayName,
    loginWithAccount,
    logout,
    route,
    navigate,
    documents,
    setPreviewDocId,
    employees,
    notifications,
    startAssistantWithPrompt,
  } = useApp();

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const navItems = useMemo(() => {
    const all: { id: NavRoute; label: string; icon: React.ReactNode; badge?: number; roles: string[] }[] = [
      { id: 'dashboard', label: t.nav.dashboard, icon: <LayoutDashboard size={19} />, roles: ['admin', 'manager', 'employee'] },
      { id: 'assistant', label: t.nav.assistant, icon: <Bot size={19} />, roles: ['admin', 'manager', 'employee'] },
      { id: 'departments', label: t.nav.departments, icon: <Building2 size={19} />, roles: ['admin', 'manager', 'employee'] },
      { id: 'documents', label: t.nav.documents, icon: <FileText size={19} />, roles: ['admin', 'manager', 'employee'] },
      { id: 'users', label: t.nav.users, icon: <Users size={19} />, roles: ['admin'] },
      { id: 'analytics', label: t.nav.analytics, icon: <BarChart3 size={19} />, roles: ['admin', 'manager'] },
      {
        id: 'notifications',
        label: t.nav.notifications,
        icon: <Bell size={19} />,
        badge: unreadCount > 0 ? unreadCount : undefined,
        roles: ['admin', 'manager', 'employee'],
      },
      { id: 'settings', label: t.nav.settings, icon: <Settings size={19} />, roles: ['admin', 'manager', 'employee'] },
    ];
    return all.filter((item) => currentUser && item.roles.includes(currentUser.role));
  }, [t, currentUser, unreadCount]);

  const globalResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const results: { key: string; title: string; kind: string; action: () => void }[] = [];

    navItems.forEach((n) => {
      if (n.label.toLowerCase().includes(q)) {
        results.push({ key: `nav-${n.id}`, title: n.label, kind: 'Page', action: () => navigate(n.id) });
      }
    });

    DEPARTMENT_ASSISTANTS.forEach((a) => {
      const name = a.name[lang];
      if (name.toLowerCase().includes(q) || a.description[lang].toLowerCase().includes(q)) {
        results.push({
          key: `ast-${a.id}`,
          title: name,
          kind: t.nav.departments,
          action: () => startAssistantWithPrompt({ assistantId: a.id, department: a.department }),
        });
      }
    });

    documents.forEach((d) => {
      if (
        d.title[lang].toLowerCase().includes(q) ||
        d.keywords.some((kw) => kw.toLowerCase().includes(q))
      ) {
        results.push({
          key: `doc-${d.id}`,
          title: d.title[lang],
          kind: t.nav.documents,
          action: () => {
            setPreviewDocId(d.id);
            navigate('documents');
          },
        });
      }
    });

    if (currentUser?.role === 'admin') {
      employees.forEach((e) => {
        if (e.name[lang].toLowerCase().includes(q) || e.email.toLowerCase().includes(q)) {
          results.push({
            key: `emp-${e.id}`,
            title: `${e.name[lang]} (${e.email})`,
            kind: t.nav.users,
            action: () => navigate('users'),
          });
        }
      });
    }

    return results.slice(0, 8);
  }, [searchQuery, navItems, lang, t, documents, employees, currentUser, navigate, setPreviewDocId, startAssistantWithPrompt]);

  if (!currentUser) return null;

  const displayName = customDisplayName.trim() || currentUser.name[lang];

  return (
    <div className="app-shell">
      <div
        className={`mobile-backdrop ${mobileOpen ? 'open' : ''}`}
        onClick={() => setMobileOpen(false)}
        aria-hidden="true"
      />

      <aside className={`sidebar ${collapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}>
        <div className="sidebar-brand">
          <div className="brand-mark">A</div>
          <div className="brand-meta">
            <strong>ARIA INDUSTRY</strong>
            <span>{t.brand.tagline}</span>
          </div>
        </div>

        <nav className="sidebar-nav" aria-label="Main Navigation">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-item ${route === item.id ? 'active' : ''}`}
              onClick={() => {
                navigate(item.id);
                setMobileOpen(false);
              }}
              title={collapsed ? item.label : undefined}
            >
              {item.icon}
              <span className="nav-label">{item.label}</span>
              {item.badge !== undefined && <span className="nav-badge">{item.badge}</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-footer-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.35rem' }}>
              <Sparkles size={14} color="var(--orange)" />
              <strong style={{ color: 'var(--orange)' }}>{t.brand.demoMode}</strong>
            </div>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.45 }}>{t.brand.companySummary}</p>
          </div>
        </div>
      </aside>

      <div className="main-column">
        <header className="topbar">
          <div className="topbar-left">
            <button
              type="button"
              className="icon-btn"
              onClick={() => {
                if (window.innerWidth <= 860) setMobileOpen((o) => !o);
                else setCollapsed((c) => !c);
              }}
              aria-label={t.topbar.toggleSidebar}
              title={t.topbar.toggleSidebar}
            >
              <Menu size={18} className="mobile-menu-icon" style={{ display: window.innerWidth <= 860 ? 'block' : 'none' }} />
              {window.innerWidth > 860 && (
                lang === 'fa' ? (
                  collapsed ? <ChevronLeft size={18} /> : <ChevronRight size={18} />
                ) : (
                  collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />
                )
              )}
            </button>

            <div className="global-search-wrap">
              <Search size={16} className="global-search-icon" />
              <input
                type="search"
                className="global-search-input"
                placeholder={t.topbar.searchPlaceholder}
                value={searchQuery}
                onFocus={() => setSearchOpen(true)}
                onBlur={() => setTimeout(() => setSearchOpen(false), 180)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSearchOpen(true);
                }}
              />
              {searchOpen && searchQuery.trim() && (
                <div className="search-dropdown">
                  {globalResults.length === 0 ? (
                    <div style={{ padding: '0.75rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                      {t.topbar.noSearchResults}
                    </div>
                  ) : (
                    globalResults.map((res) => (
                      <button
                        key={res.key}
                        type="button"
                        className="search-result-item"
                        onMouseDown={() => {
                          res.action();
                          setSearchQuery('');
                          setSearchOpen(false);
                        }}
                      >
                        <span style={{ fontWeight: 600, fontSize: '0.86rem' }}>{res.title}</span>
                        <span className="badge badge-blue">{res.kind}</span>
                      </button>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="topbar-actions">
            <span className="badge badge-demo profile-name-hide">{t.brand.demoMode}</span>

            <button
              type="button"
              className="icon-btn"
              onClick={() => navigate('notifications')}
              aria-label={t.topbar.notifications}
              title={t.topbar.notifications}
            >
              <Bell size={18} />
              {unreadCount > 0 && <span className="notif-dot">{unreadCount}</span>}
            </button>

            <button
              type="button"
              className="icon-btn"
              onClick={() => setLang(lang === 'en' ? 'fa' : 'en')}
              aria-label={t.topbar.switchLanguage}
              title={t.topbar.switchLanguage}
              style={{ width: 'auto', paddingInline: '0.6rem', gap: '0.35rem', fontSize: '0.8rem', fontWeight: 700 }}
            >
              <Globe size={16} />
              <span>{lang === 'en' ? 'FA' : 'EN'}</span>
            </button>

            <button
              type="button"
              className="icon-btn"
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
              aria-label={t.topbar.switchTheme}
              title={t.topbar.switchTheme}
            >
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>

            <div style={{ position: 'relative' }}>
              <button
                type="button"
                className="profile-trigger"
                onClick={() => setProfileOpen((o) => !o)}
              >
                <span className="avatar-circle" style={{ background: currentUser.accentColor }}>
                  {currentUser.avatarInitials}
                </span>
                <div className="profile-name-hide" style={{ textAlign: 'start', lineHeight: 1.25 }}>
                  <div style={{ fontSize: '0.82rem', fontWeight: 700 }}>{displayName}</div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                    {t.roles[currentUser.role]}
                  </div>
                </div>
              </button>

              {profileOpen && (
                <div className="dropdown-menu">
                  <div style={{ padding: '0.45rem 0.6rem', borderBottom: '1px solid var(--border-subtle)', marginBottom: '0.35rem' }}>
                    <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{t.topbar.signedInAs}</div>
                    <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>{displayName}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{currentUser.email}</div>
                  </div>

                  <div style={{ padding: '0.3rem 0.6rem', fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                    {t.topbar.switchAccount}
                  </div>
                  {DEMO_ACCOUNTS.map((acc) => (
                    <button
                      key={acc.id}
                      type="button"
                      className="search-result-item"
                      onClick={() => {
                        loginWithAccount(acc.role);
                        setProfileOpen(false);
                      }}
                    >
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.83rem' }}>
                        <UserCog size={15} />
                        {t.roles[acc.role]}
                      </span>
                      {currentUser.role === acc.role && <span className="badge badge-emerald">●</span>}
                    </button>
                  ))}

                  <div style={{ borderTop: '1px solid var(--border-subtle)', marginTop: '0.35rem', paddingTop: '0.35rem' }}>
                    <button
                      type="button"
                      className="search-result-item"
                      style={{ color: 'var(--coral)' }}
                      onClick={() => {
                        setProfileOpen(false);
                        logout();
                      }}
                    >
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', fontWeight: 600 }}>
                        <LogOut size={15} />
                        {t.topbar.logout}
                      </span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="page-content">{children}</main>
      </div>
    </div>
  );
};
