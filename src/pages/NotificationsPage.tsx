import React, { useState } from 'react';
import { Bell, CheckCheck, ExternalLink, MailOpen, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const NotificationsPage: React.FC = () => {
  const { lang, t, notifications, setNotifications, navigate, setPreviewDocId } = useApp();
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const visible = notifications.filter((n) => (filter === 'unread' ? !n.read : true));

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const toggleRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: !n.read } : n)));
  };

  const dismiss = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <div style={{ display: 'grid', gap: '1.2rem' }}>
      <div className="page-header" style={{ marginBottom: 0 }}>
        <div>
          <h1 className="page-title">{t.notifications.title}</h1>
          <p className="page-subtitle">{t.notifications.subtitle}</p>
        </div>

        <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`btn btn-sm ${filter === 'all' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setFilter('all')}
          >
            {t.notifications.all} ({notifications.length})
          </button>
          <button
            type="button"
            className={`btn btn-sm ${filter === 'unread' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setFilter('unread')}
          >
            {t.notifications.unread} ({notifications.filter((n) => !n.read).length})
          </button>
          <button type="button" className="btn btn-secondary btn-sm" onClick={markAllRead}>
            <CheckCheck size={15} />
            {t.notifications.markAllRead}
          </button>
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="card" style={{ padding: '2.5rem', textAlign: 'center', color: 'var(--text-muted)' }}>
          {t.notifications.empty}
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '0.75rem' }}>
          {visible.map((n) => (
            <div
              key={n.id}
              className="card"
              style={{
                padding: '1.1rem 1.25rem',
                borderInlineStart: n.read ? undefined : '4px solid var(--blue)',
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '1rem',
              }}
            >
              <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'flex-start', flex: '1 1 340px' }}>
                <span
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 10,
                    background: n.read ? 'var(--bg-elevated)' : 'rgba(37,99,235,0.12)',
                    color: n.read ? 'var(--text-muted)' : 'var(--blue)',
                    display: 'grid',
                    placeItems: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Bell size={18} />
                </span>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.25rem' }}>
                    <span className="badge badge-violet">{t.notifications.categories[n.category]}</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{n.timestamp[lang]}</span>
                  </div>
                  <h2 style={{ fontSize: '0.98rem', fontWeight: 800 }}>{n.title[lang]}</h2>
                  <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>{n.message[lang]}</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => {
                    if (!n.read) toggleRead(n.id);
                    if (n.targetDocId) setPreviewDocId(n.targetDocId);
                    navigate(n.targetRoute);
                  }}
                >
                  <ExternalLink size={13} />
                  {t.notifications.openRelated}
                </button>
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => toggleRead(n.id)}>
                  <MailOpen size={13} />
                  {n.read ? t.notifications.markUnread : t.notifications.markRead}
                </button>
                <button type="button" className="btn btn-danger btn-sm" onClick={() => dismiss(n.id)} title={t.notifications.dismiss}>
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
