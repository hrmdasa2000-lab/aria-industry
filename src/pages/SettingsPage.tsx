import React, { useState } from 'react';
import { Bell, Check, Globe, Info, Moon, RotateCcw, Shield, Sun, User } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const SettingsPage: React.FC = () => {
  const {
    lang,
    setLang,
    theme,
    setTheme,
    compactMode,
    setCompactMode,
    t,
    currentUser,
    customDisplayName,
    setCustomDisplayName,
    notifPrefs,
    setNotifPrefs,
    resetDemoData,
  } = useApp();

  const [nameDraft, setNameDraft] = useState(customDisplayName);
  const [toast, setToast] = useState('');
  const [simSso, setSimSso] = useState(true);
  const [simAudit, setSimAudit] = useState(true);

  if (!currentUser) return null;

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  };

  return (
    <div style={{ display: 'grid', gap: '1.25rem' }}>
      <div className="page-header" style={{ marginBottom: 0 }}>
        <div>
          <h1 className="page-title">{t.settings.title}</h1>
          <p className="page-subtitle">{t.settings.subtitle}</p>
        </div>
        {toast && (
          <span className="badge badge-emerald" style={{ padding: '0.45rem 0.9rem', fontSize: '0.82rem' }}>
            <Check size={14} />
            {toast}
          </span>
        )}
      </div>

      <div className="grid-2">
        {/* Profile */}
        <div className="card" style={{ padding: '1.25rem', display: 'grid', gap: '0.85rem' }}>
          <h2 style={{ fontSize: '1.02rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <User size={18} color="var(--blue)" />
            {t.settings.profileTitle}
          </h2>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{t.settings.profileSimNote}</p>
          <div style={{ fontSize: '0.86rem', display: 'grid', gap: '0.25rem' }}>
            <div><strong>{currentUser.name[lang]}</strong> ({t.roles[currentUser.role]})</div>
            <div style={{ color: 'var(--text-muted)' }}>{currentUser.email} · {t.departments[currentUser.department]}</div>
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.3rem' }}>
              {t.settings.displayName}
            </label>
            <input
              type="text"
              className="input"
              value={nameDraft}
              onChange={(e) => setNameDraft(e.target.value)}
              placeholder={currentUser.name[lang]}
            />
          </div>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            style={{ justifySelf: 'start' }}
            onClick={() => {
              setCustomDisplayName(nameDraft);
              notify(t.settings.savedToast);
            }}
          >
            {t.settings.saveProfile}
          </button>
        </div>

        {/* Language & Appearance */}
        <div className="card" style={{ padding: '1.25rem', display: 'grid', gap: '1rem', alignContent: 'start' }}>
          <div>
            <h2 style={{ fontSize: '1.02rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
              <Globe size={18} color="var(--cyan)" />
              {t.settings.languageTitle}
            </h2>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '0.65rem' }}>{t.settings.languageDesc}</p>
            <div style={{ display: 'flex', gap: '0.55rem' }}>
              <button
                type="button"
                className={`btn btn-sm ${lang === 'en' ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setLang('en')}
              >
                English (LTR)
              </button>
              <button
                type="button"
                className={`btn btn-sm ${lang === 'fa' ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setLang('fa')}
              >
                فارسی (RTL)
              </button>
            </div>
          </div>

          <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '0.9rem' }}>
            <h2 style={{ fontSize: '1.02rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.6rem' }}>
              {theme === 'light' ? <Sun size={18} color="var(--orange)" /> : <Moon size={18} color="var(--violet)" />}
              {t.settings.appearanceTitle}
            </h2>
            <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
              <button
                type="button"
                className={`btn btn-sm ${theme === 'light' ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setTheme('light')}
              >
                <Sun size={14} />
                {t.settings.lightMode}
              </button>
              <button
                type="button"
                className={`btn btn-sm ${theme === 'dark' ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setTheme('dark')}
              >
                <Moon size={14} />
                {t.settings.darkMode}
              </button>
            </div>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', fontSize: '0.86rem', cursor: 'pointer' }}>
              <input type="checkbox" checked={compactMode} onChange={(e) => setCompactMode(e.target.checked)} />
              {t.settings.compactLabel}
            </label>
          </div>
        </div>

        {/* Notifications */}
        <div className="card" style={{ padding: '1.25rem', display: 'grid', gap: '0.75rem', alignContent: 'start' }}>
          <h2 style={{ fontSize: '1.02rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Bell size={18} color="var(--violet)" />
            {t.settings.notifTitle}
          </h2>
          {(
            [
              ['policyUpdates', t.settings.notifPolicy],
              ['documentChanges', t.settings.notifDocs],
              ['reportAlerts', t.settings.notifReports],
              ['maintenanceNotices', t.settings.notifMaint],
            ] as const
          ).map(([key, label]) => (
            <label key={key} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.87rem', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={notifPrefs[key]}
                onChange={(e) => {
                  setNotifPrefs((p) => ({ ...p, [key]: e.target.checked }));
                  notify(t.settings.savedToast);
                }}
              />
              {label}
            </label>
          ))}
        </div>

        {/* Security & System Info */}
        <div className="card" style={{ padding: '1.25rem', display: 'grid', gap: '0.9rem', alignContent: 'start' }}>
          <div>
            <h2 style={{ fontSize: '1.02rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
              <Shield size={18} color="var(--emerald)" />
              {t.settings.securityTitle}
            </h2>
            <p style={{ fontSize: '0.8rem', color: 'var(--orange)', marginBottom: '0.6rem' }}>{t.settings.securitySimNote}</p>
            <div style={{ display: 'grid', gap: '0.5rem', fontSize: '0.86rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', cursor: 'pointer' }}>
                <input type="checkbox" checked={simSso} onChange={(e) => setSimSso(e.target.checked)} />
                {t.settings.ssoToggle}
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', cursor: 'pointer' }}>
                <input type="checkbox" checked={simAudit} onChange={(e) => setSimAudit(e.target.checked)} />
                {t.settings.auditToggle}
              </label>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{t.settings.sessionTimeout}</div>
            </div>
          </div>

          <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '0.85rem', display: 'grid', gap: '0.45rem' }}>
            <h2 style={{ fontSize: '1.02rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Info size={18} color="var(--blue)" />
              {t.settings.systemTitle}
            </h2>
            <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)' }}>{t.settings.systemVersion}</div>
            <div style={{ fontSize: '0.83rem', color: 'var(--text-muted)' }}>{t.settings.systemStorage}</div>
            <button
              type="button"
              className="btn btn-danger btn-sm"
              style={{ justifySelf: 'start', marginTop: '0.35rem' }}
              onClick={() => {
                resetDemoData();
                setNameDraft('');
                notify(t.settings.resetDone);
              }}
            >
              <RotateCcw size={14} />
              {t.settings.resetDemo}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
