import React, { useState } from 'react';
import { Globe, KeyRound, Lock, Mail, Moon, ShieldCheck, Sparkles, Sun } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DEMO_ACCOUNTS } from '../data/demoData';

export const LoginPage: React.FC = () => {
  const { lang, setLang, theme, setTheme, t, loginWithAccount, loginWithCredentials } = useApp();
  const [email, setEmail] = useState(DEMO_ACCOUNTS[0].email);
  const [password, setPassword] = useState(DEMO_ACCOUNTS[0].password);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!loginWithCredentials(email, password)) {
      setError(t.login.invalidError);
    }
  };

  return (
    <div className="login-page">
      <div className="login-hero">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div className="brand-mark" style={{ background: 'rgba(255,255,255,0.18)', border: '1px solid rgba(255,255,255,0.35)' }}>
              A
            </div>
            <div>
              <strong style={{ fontSize: '1.1rem', letterSpacing: '0.06em', display: 'block' }}>ARIA INDUSTRY</strong>
              <span style={{ fontSize: '0.75rem', opacity: 0.8 }}>{t.brand.companySummary}</span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.45rem' }}>
            <button
              type="button"
              className="icon-btn"
              style={{ background: 'rgba(255,255,255,0.14)', borderColor: 'rgba(255,255,255,0.28)', color: '#fff', width: 'auto', paddingInline: '0.65rem', gap: '0.35rem', fontSize: '0.8rem', fontWeight: 700 }}
              onClick={() => setLang(lang === 'en' ? 'fa' : 'en')}
            >
              <Globe size={15} />
              {lang === 'en' ? 'FA' : 'EN'}
            </button>
            <button
              type="button"
              className="icon-btn"
              style={{ background: 'rgba(255,255,255,0.14)', borderColor: 'rgba(255,255,255,0.28)', color: '#fff' }}
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
              aria-label={t.topbar.switchTheme}
            >
              {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
            </button>
          </div>
        </div>

        <div style={{ marginBlock: '2.5rem' }}>
          <span
            className="badge"
            style={{ background: 'rgba(6, 182, 212, 0.22)', color: '#67e8f9', border: '1px solid rgba(103,232,249,0.35)', marginBottom: '1rem' }}
          >
            <Sparkles size={13} />
            {t.login.heroBadge}
          </span>
          <h1 style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.75rem)', fontWeight: 800, lineHeight: 1.18, marginBottom: '1rem' }}>
            {t.login.heroTitle}
          </h1>
          <p style={{ opacity: 0.88, maxWidth: '520px', fontSize: '1rem', lineHeight: 1.7 }}>
            {t.login.heroDesc}
          </p>
        </div>

        <div className="grid-3" style={{ gap: '0.85rem' }}>
          {[
            { val: '~150', label: t.login.heroStat1Label },
            { val: '08', label: t.login.heroStat2Label },
            { val: '06', label: t.login.heroStat3Label },
          ].map((stat) => (
            <div
              key={stat.label}
              style={{
                background: 'rgba(255,255,255,0.1)',
                border: '1px solid rgba(255,255,255,0.18)',
                borderRadius: '14px',
                padding: '0.9rem 1rem',
              }}
            >
              <div style={{ fontSize: '1.45rem', fontWeight: 800 }}>{stat.val}</div>
              <div style={{ fontSize: '0.78rem', opacity: 0.82 }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="login-form-pane">
        <div style={{ width: 'min(100%, 470px)' }}>
          <div style={{ marginBottom: '1.35rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.45rem' }}>
              <span className="badge badge-demo">{t.brand.demoMode}</span>
            </div>
            <h2 style={{ fontSize: '1.55rem', fontWeight: 800 }}>{t.login.formTitle}</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginTop: '0.25rem' }}>
              {t.login.formSubtitle}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="card" style={{ padding: '1.35rem', marginBottom: '1.2rem' }}>
            <div style={{ display: 'grid', gap: '0.9rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '0.35rem' }}>
                  {t.login.emailLabel}
                </label>
                <div style={{ position: 'relative' }}>
                  <Mail size={16} style={{ position: 'absolute', top: '50%', insetInlineStart: '0.8rem', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  <input
                    type="email"
                    className="input"
                    style={{ paddingInlineStart: '2.35rem', direction: 'ltr' }}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '0.35rem' }}>
                  {t.login.passwordLabel}
                </label>
                <div style={{ position: 'relative' }}>
                  <Lock size={16} style={{ position: 'absolute', top: '50%', insetInlineStart: '0.8rem', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  <input
                    type="password"
                    className="input"
                    style={{ paddingInlineStart: '2.35rem', direction: 'ltr' }}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>

              {error && (
                <div className="badge badge-coral" style={{ borderRadius: '10px', padding: '0.55rem 0.75rem', fontSize: '0.8rem', whiteSpace: 'normal' }}>
                  {error}
                </div>
              )}

              <button type="submit" className="btn btn-primary" style={{ width: '100%', paddingBlock: '0.72rem' }}>
                <ShieldCheck size={17} />
                {t.login.signInBtn}
              </button>
            </div>
          </form>

          <div className="card" style={{ padding: '1.1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
              <KeyRound size={15} color="var(--blue)" />
              {t.login.quickAccessTitle}
            </div>

            <div style={{ display: 'grid', gap: '0.6rem' }}>
              {DEMO_ACCOUNTS.map((acc) => (
                <button
                  key={acc.id}
                  type="button"
                  className="card card-interactive"
                  style={{
                    padding: '0.72rem 0.9rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.75rem',
                    textAlign: 'start',
                  }}
                  onClick={() => loginWithAccount(acc.role)}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', minWidth: 0 }}>
                    <span className="avatar-circle" style={{ background: acc.accentColor }}>
                      {acc.avatarInitials}
                    </span>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>{t.roles[acc.role]}</div>
                      <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', direction: 'ltr' }}>
                        {acc.email} · {acc.password}
                      </div>
                    </div>
                  </div>
                  <span className="badge badge-blue">{t.login.enterAs}</span>
                </button>
              ))}
            </div>
          </div>

          <p style={{ marginTop: '0.9rem', fontSize: '0.76rem', color: 'var(--text-muted)', textAlign: 'center' }}>
            {t.login.demoDisclaimer}
          </p>
        </div>
      </div>
    </div>
  );
};
